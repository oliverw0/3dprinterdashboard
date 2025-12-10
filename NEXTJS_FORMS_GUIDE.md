# Next.js Forms Guide - Step by Step Considerations

## 1. **Client vs Server Components**

### When to use `'use client'`:
- ✅ Need to use browser APIs (`alert`, `localStorage`, event handlers)
- ✅ Need interactive state (`useState`, `useEffect`)
- ✅ Need form validation feedback in real-time
- ✅ Need to clear form fields after submission

### When to keep as Server Component:
- ✅ Simple forms that only submit data
- ✅ No client-side interactivity needed
- ✅ Using server actions directly in `action` prop

## 2. **Server Actions Setup**

### Always mark server action files:
```typescript
'use server';  // Must be at the top of the file

export async function myAction(formData: FormData) {
  // Server-only code here
}
```

**Why?** This prevents server-only dependencies (like `fs`, `postgres`) from being bundled into client code.

### Server Action Best Practices:
- ✅ Keep server actions in separate files with `'use server'`
- ✅ Can be imported from client components safely
- ✅ Return objects with `error` or `success` fields
- ✅ Use `redirect()` for successful navigation (throws special error)

## 3. **Form Data Handling**

### Input Requirements:
```tsx
// Always add name attributes!
<input type="email" name="email" />  // ✅ Required
<input type="password" name="password" />  // ✅ Required
```

**Why?** `FormData` uses `name` attributes, not `id` or React state.

### Form Submission Patterns:

#### Pattern A: Server Action Direct (Server Component)
```tsx
<form action={async (formData: FormData) => {
  'use server';
  await myAction(formData);
}}>
```

#### Pattern B: Client Handler (Client Component)
```tsx
'use client';

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const result = await myAction(formData);
  // Handle result on client
};
```

## 4. **Error Handling**

### Server Action Error Returns:
```typescript
// In server action
if (error) {
  return { error: 'Error message' };
}
return { success: true };
```

### Client-Side Error Display:
```tsx
// Option 1: Alert (simple)
if (result?.error) {
  alert(result.error);
}

// Option 2: State-based (better UX)
const [error, setError] = useState<string | null>(null);
if (result?.error) {
  setError(result.error);
}
```

## 5. **Redirects in Server Actions**

### Important: `redirect()` throws an error!
```typescript
// In server action
if (success) {
  redirect('/dashboard');  // This throws NEXT_REDIRECT error
}
```

### Handling Redirects from Client:
```tsx
try {
  const result = await login(formData);
  // If we get here, no redirect happened
  if (result?.error) {
    alert(result.error);
  }
} catch (error: any) {
  // redirect() throws a special error
  if (error?.digest?.startsWith('NEXT_REDIRECT')) {
    // Redirect is happening, Next.js handles it
    router.push('/dashboard');  // Optional: manual redirect
  }
}
```

**Note:** Next.js automatically handles `redirect()` from server actions, even when called from client components.

## 6. **Form State Management**

### Loading States:
```tsx
const [isPending, setIsPending] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsPending(true);
  try {
    await myAction(formData);
  } finally {
    setIsPending(false);
  }
};

<button disabled={isPending}>
  {isPending ? 'Submitting...' : 'Submit'}
</button>
```

### Clearing Form Fields:
```tsx
// After error - clear password
if (result?.error) {
  const passwordField = form.querySelector('input[name="password"]') as HTMLInputElement;
  if (passwordField) passwordField.value = '';
}

// Or use refs
const passwordRef = useRef<HTMLInputElement>(null);
if (result?.error) {
  passwordRef.current?.value = '';
}
```

## 7. **Validation**

### Client-Side Validation (UX):
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const email = formData.get('email') as string;
  
  // Quick client-side check
  if (!email || !email.includes('@')) {
    alert('Please enter a valid email');
    return;
  }
  
  // Then call server action
  await myAction(formData);
};
```

### Server-Side Validation (Security):
```typescript
'use server';

export async function myAction(formData: FormData) {
  const email = formData.get('email') as string;
  
  // Always validate on server!
  if (!email || !isValidEmail(email)) {
    return { error: 'Invalid email' };
  }
  
  // Process...
}
```

**Rule:** Client validation = UX, Server validation = Security

## 8. **Security Considerations**

### ✅ DO:
- Always validate on server
- Sanitize user input
- Use parameterized queries (Drizzle ORM does this)
- Never trust client-side validation alone
- Use environment variables for secrets

### ❌ DON'T:
- Store passwords in plain text (use hashing like bcrypt)
- Expose sensitive logic to client
- Trust form data without validation
- Use `eval()` or dangerous string operations

## 9. **User Experience Best Practices**

### Feedback:
- ✅ Show loading states
- ✅ Clear sensitive fields (password) on error
- ✅ Display errors clearly (not just alerts)
- ✅ Success messages or redirects
- ✅ Disable submit button during submission

### Accessibility:
- ✅ Use proper form labels
- ✅ Associate labels with inputs
- ✅ Provide error messages that screen readers can access
- ✅ Use semantic HTML

## 10. **Common Pitfalls**

### ❌ Forgetting `name` attributes
```tsx
<input type="email" />  // ❌ FormData won't capture this
<input type="email" name="email" />  // ✅ Correct
```

### ❌ Missing `'use server'` in action files
```typescript
// ❌ Causes bundling errors
export async function myAction() { }

// ✅ Correct
'use server';
export async function myAction() { }
```

### ❌ Trying to use `alert()` in server components
```tsx
// ❌ Won't work
<form action={async () => {
  alert('Error');  // Server can't show alerts!
}}>

// ✅ Use client component
'use client';
const handleSubmit = async () => {
  const result = await myAction();
  if (result?.error) {
    alert(result.error);  // Works on client
  }
};
```

### ❌ Not handling redirects properly
```tsx
// ❌ Might cause issues
const result = await login(formData);
if (result) redirect('/');  // Can't redirect from client like this

// ✅ Let server action handle redirect
// Server action calls redirect(), Next.js handles it
```

## 11. **Recommended Form Structure**

```tsx
'use client';

import { useState } from 'react';
import { myAction } from './actions';

export default function MyForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const result = await myAction(formData);
      
      if (result?.error) {
        setError(result.error);
        // Clear sensitive fields
        const passwordField = form.querySelector('input[name="password"]') as HTMLInputElement;
        if (passwordField) passwordField.value = '';
      }
    } catch (error) {
      // Handle redirects or other errors
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <input type="email" name="email" required />
      <input type="password" name="password" required />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
```

## 12. **Quick Checklist**

Before submitting your form code, check:
- [ ] Added `name` attributes to all inputs
- [ ] Server actions have `'use server'` directive
- [ ] Client components marked with `'use client'` if needed
- [ ] Error handling implemented
- [ ] Loading states for better UX
- [ ] Server-side validation in place
- [ ] Sensitive fields cleared on error
- [ ] Proper TypeScript types
- [ ] Accessibility considerations (labels, ARIA)

