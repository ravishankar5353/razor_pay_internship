import { NextRequest, NextResponse } from 'next/server';
import { generateAICompletion } from '@/lib/gemini';
import { ALL_PRODUCTS } from '@/data/mock-products';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, customerId, budget } = body;

    const systemPrompt = `You are Aura, the conversational commerce AI shopping agent for Commerce AI OS.
You help customers find products, build optimized bundles, and keep transactions within their budget constraints.
You have access to a structured catalog of organic groceries, electronics, smart home, gourmet pantry, wellness, and fashion products.
When responding, extract constraints (budget, family size, dietary preferences) and provide concise, helpful recommendations without exposing internal chain of thought.`;

    const aiResult = await generateAICompletion({
      prompt: `User Request: "${query}". Customer ID: ${customerId || 'USR-1048'}. Budget: ${budget || 'Not specified'}. Provide recommended product matches and a bundle discount offer.`,
      systemInstruction: systemPrompt,
      responseFormat: 'json',
    });

    return NextResponse.json({
      success: true,
      data: JSON.parse(aiResult.content),
      isFallback: aiResult.isFallback,
      model: aiResult.model,
    });
  } catch (error) {
    console.error('Error in /api/ai/chat:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to process AI chat request',
      fallback: {
        intent: 'FAMILY_GROCERY_BUNDLE',
        message: 'Loaded curated healthy grocery bundle under budget.',
        recommendedProductIds: ['p-groc-1', 'p-groc-4', 'p-groc-5'],
      }
    }, { status: 200 });
  }
}
