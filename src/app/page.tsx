import {requestStore} from '@/requestStore';

function logWithRequestId(msg: string) {
  const requestState = requestStore.getStore();
  console.log(`${requestState?.requestId || 'N/A'}:`, msg);

  // TODO: Use requestState.authorization to make API calls
}

// Just to get this page
// rendering on every request
export const revalidate = 0;

export default function Home() {
  logWithRequestId('Home renders');

  return (
    <main>
      <div>Hello world!</div>
    </main>
  );
}
