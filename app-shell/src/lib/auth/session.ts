export interface SessionUser {
  id: string;
  email: string;
  role: 'am' | 'dm' | 'reviewer' | 'sales_head' | 'admin';
}

export interface RequestContext {
  user: SessionUser;
}

export async function getRequestContext(): Promise<RequestContext> {
  return {
    user: {
      id: '00000000-0000-0000-0000-000000000001',
      email: 'am@webknot.com',
      role: 'am',
    },
  };
}
