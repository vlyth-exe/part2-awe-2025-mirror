# Error Pages Documentation

This directory contains a comprehensive set of modern, cohesive error pages designed to match your site's aesthetic using the existing design system.

## Available Error Pages

### Built-in Error Pages

- **404 Not Found** (`not-found.tsx`) - Displayed when a page doesn't exist
- **Global Error** (`error.tsx`) - Catches unexpected application errors
- **Unauthorized** (`unauthorized.tsx`) - Displayed for 403 access denied errors
- **Server Error** (`server-error.tsx`) - Displayed for 500 internal server errors
- **Maintenance** (`maintenance.tsx`) - Displayed during scheduled maintenance
- **Gone** (`gone.tsx`) - Displayed for 410 permanently removed resources

### Reusable Component

- **ErrorPage** (`../components/ErrorPage.tsx`) - A flexible, reusable component for creating custom error pages

## Using the ErrorPage Component

The `ErrorPage` component provides a consistent look and feel across all error pages with customizable options.

### Props

```typescript
interface ErrorPageProps {
    errorCode?: string;                    // Displayed error code (e.g., "404")
    title: string;                         // Main error title
    description: string;                  // Error description
    icon?: React.ReactNode;                // Custom icon (SVG or component)
    iconColor?: "primary" | "destructive" | "orange" | "blue" | "muted";
    gradientVariant?: "primary" | "destructive" | "orange" | "blue" | "muted";
    actions?: ErrorAction[];               // Array of action buttons
    alert?: ErrorAlert;                    // Optional alert box with error details
    additionalContent?: React.ReactNode;  // Extra content below alert
    footerMessage?: string;               // Small footer message
}

interface ErrorAction {
    label: string;                        // Button text
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    href?: string;                        // Link for navigation
    onClick?: () => void;                 // Click handler
}

interface ErrorAlert {
    title: string;                        // Alert title
    description?: string;                 // Alert description
    errorId?: string;                     // Optional error identifier
}
```

## Examples

### Basic Error Page

```tsx
import ErrorPage from "@/components/ErrorPage";

export default function CustomError() {
    return (
        <ErrorPage
            errorCode="400"
            title="Bad Request"
            description="The server could not understand your request."
            iconColor="destructive"
            gradientVariant="destructive"
            actions={[
                { label: "Go Back", onClick: () => window.history.back() },
                { label: "Home", href: "/", variant: "outline" }
            ]}
        />
    );
}
```

### Error Page with Custom Icon

```tsx
import ErrorPage from "@/components/ErrorPage";

export default function CustomIconError() {
    const customIcon = (
        <svg className="w-20 h-20 text-purple-500 animate-pulse" fill="none" stroke="currentColor">
            {/* Your SVG path */}
        </svg>
    );

    return (
        <ErrorPage
            title="Rate Limit Exceeded"
            description="You've made too many requests. Please wait before trying again."
            icon={customIcon}
            iconColor="primary"
            actions={[
                { label: "Retry", onClick: () => window.location.reload() },
                { label: "Home", href: "/", variant: "outline" }
            ]}
        />
    );
}
```

### Error Page with Alert Details

```tsx
import ErrorPage from "@/components/ErrorPage";

export default function DetailedError() {
    return (
        <ErrorPage
            title="Payment Failed"
            description="We couldn't process your payment."
            iconColor="destructive"
            gradientVariant="destructive"
            alert={{
                title: "Transaction declined",
                description: "Your card was declined. Please try a different payment method.",
                errorId: "TXN-12345"
            }}
            actions={[
                { label: "Try Again", href: "/checkout" },
                { label: "Contact Support", href: "/support", variant: "outline" }
            ]}
            footerMessage="Need help? Contact our support team."
        />
    );
}
```

### Error Page with Additional Content

```tsx
import ErrorPage from "@/components/ErrorPage";

export default function RichContentError() {
    const additionalContent = (
        <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium text-foreground">
                    What should I do?
                </p>
                <p className="text-sm text-muted-foreground">
                    Check your network connection and try again. If the problem persists, 
                    contact our support team with the error ID above.
                </p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <p className="text-sm text-blue-900 dark:text-blue-100">
                    💡 Tip: Clearing your browser cache might resolve this issue.
                </p>
            </div>
        </div>
    );

    return (
        <ErrorPage
            title="Connection Error"
            description="We couldn't connect to our servers."
            iconColor="blue"
            gradientVariant="blue"
            additionalContent={additionalContent}
            actions={[
                { label: "Retry", onClick: () => window.location.reload() },
                { label: "Home", href: "/", variant: "outline" }
            ]}
        />
    );
}
```

## Color Variants

Choose from these preset color variants for icons and backgrounds:

- **primary** - Purple/indigo theme (default)
- **destructive** - Red theme for critical errors
- **orange** - Orange theme for warnings
- **blue** - Blue theme for informational errors
- **muted** - Gray theme for neutral errors

## Best Practices

1. **Use descriptive titles** - Clearly explain what went wrong
2. **Provide helpful descriptions** - Guide users on what to do next
3. **Include relevant actions** - Give users clear paths to resolve issues
4. **Use appropriate colors** - Match the severity of the error
5. **Add error IDs** - Include unique identifiers for debugging
6. **Keep it accessible** - Ensure all text is readable and navigable

## Customization

### Adding New Error Pages

1. Create a new file in this directory (e.g., `timeout.tsx`)
2. Use the `ErrorPage` component for consistency
3. Import and use in your routes as needed

### Modifying Default Pages

All error pages can be customized by editing their respective files. The `ErrorPage` component handles the layout and styling, so you only need to modify the props passed to it.

## Next.js Integration

### Not Found Pages

The `not-found.tsx` file is automatically used by Next.js when a route isn't found.

### Error Pages

The `error.tsx` file catches errors in your app directory and displays the error UI.

### Custom Error Routes

For custom error codes or scenarios, create routes that return your error components:

```tsx
// app/error/unauthorized/page.tsx
import Unauthorized from "../unauthorized";

export default function UnauthorizedPage() {
    return <Unauthorized />;
}
```

## Testing

To test error pages during development:

1. **404 Error**: Visit a non-existent route
2. **Global Error**: Add `throw new Error()` to a component
3. **Custom Errors**: Navigate to your custom error routes

## Support

For questions or issues with error pages, refer to:
- Next.js Error Handling documentation
- Tailwind CSS documentation for styling
- shadcn/ui component documentation