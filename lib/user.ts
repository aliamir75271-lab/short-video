import { auth, currentUser} from '@clerk/nextjs/server';
import { supabaseAdmin } from './supabase';

/**
 * Fetch the currently authenticated user's data from Supabase.
 * Returns null if the user is not authenticated or not found in the database.
 */
export async function syncUser () {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return  {error:  'User not found'};
    }

    const { data: exitinUser } = await supabaseAdmin
      .from('Users')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (!exitinUser) {
      const {error} = await supabaseAdmin.from('Users').insert({
         user_id: userId,
         email: user.emailAddresses[0].emailAddress,
         name:`${user.firstName} ${user.lastName}`,
         
      });
      if(error){
        console.error('Error fetching user from Supabase:', error);
        return {error : error.message};
      }
    }

    return {success : true};
  } catch (error){
      console.error('syncUser error:', error);
      return {error : "internal server error"};
          
  }
}
