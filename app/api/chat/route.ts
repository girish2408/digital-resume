
import { OpenAI } from 'openai';
import * as lancedb from '@lancedb/lancedb';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import { retrieveRelevantSnippets } from '@/lib/retrieval';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const NO_ANSWER_MESSAGE =
  "I don't have enough details on that specific topic in my current knowledge base to provide an accurate answer, but I would be happy to discuss it further if you get in touch!";

// Keyword-based retrieval over data/profile.json and data/projects.json.
// Used whenever the vector pipeline (OpenAI embeddings + LanceDB) is unavailable,
// e.g. missing API key, exhausted quota, or an empty knowledge table.
function keywordFallbackResponse(message: string): string {
  const snippets = retrieveRelevantSnippets(message, 2);
  if (snippets.length === 0) {
    return NO_ANSWER_MESSAGE;
  }
  return snippets.map((s) => s.content).join('\n\n');
}

async function vectorRagResponse(message: string): Promise<string | null> {
  const dbPath = path.join(process.cwd(), 'data/lancedb');
  const db = await lancedb.connect(dbPath);

  const tableNames = await db.tableNames();
  if (!tableNames.includes('knowledge')) {
    return null;
  }
  const table = await db.openTable('knowledge');

  // Generate embedding for query
  const embeddingResponse = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: message,
  });
  const queryVector = embeddingResponse.data[0].embedding;

  // Search vector DB
  const results = await table.vectorSearch(queryVector).limit(3).toArray();

  if (results.length === 0) {
    return NO_ANSWER_MESSAGE;
  }

  const context = results.map((r: any) => r.text).join('\n---\n');

  const systemPrompt = `You are a helpful assistant for Girish's resume/portfolio.
    You have access to the following context from his knowledge base:

    ${context}

    Answer the user's question based ONLY on the above context.
    If the answer is not in the context, say exactly: "${NO_ANSWER_MESSAGE}".
    Do not hallucinate or use outside knowledge.
    Keep the answer concise and helpful.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message },
    ],
  });

  return completion.choices[0].message.content || NO_ANSWER_MESSAGE;
}

export async function POST(req: NextRequest) {
  let message: string;
  try {
    ({ message } = await req.json());
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!message) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  try {
    const response = await vectorRagResponse(message);
    if (response !== null) {
      return NextResponse.json({ response });
    }
    console.warn('Vector knowledge table unavailable, using keyword retrieval fallback.');
  } catch (error) {
    console.error('Vector RAG pipeline failed, using keyword retrieval fallback:', error);
  }

  try {
    return NextResponse.json({ response: keywordFallbackResponse(message) });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
