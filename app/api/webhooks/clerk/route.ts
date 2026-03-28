import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local');
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);
  let evt: WebhookEvent;

  const wh = new Webhook(WEBHOOK_SECRET);

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400,
    });
  }

  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { id, email_addresses, primary_email_address_id, first_name, last_name } = evt.data;
    
    // Fallback to first email if primary is not found
    const primaryEmail = email_addresses.find(e => e.id === primary_email_address_id)?.email_address || email_addresses[0]?.email_address;
    const name = [first_name, last_name].filter(Boolean).join(' ');

    const { error } = await supabaseAdmin.from('Users').insert({
      id,
      email: primaryEmail,
      name,
    });

    if (error) {
      console.error('Error inserting user to Supabase:', error);
      return new Response('Error saving user', { status: 500 });
    }
  }

  return new Response('', { status: 200 });
}
