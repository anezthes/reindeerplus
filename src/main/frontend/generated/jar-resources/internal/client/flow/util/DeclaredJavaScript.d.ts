/**
 * Access to what the generated bundle registers for the JavaScript that
 * `@JsDefinition` interfaces declare: a function per method that runs its
 * JavaScript when called, a function per method that declares a snippet, and,
 * outside production, what a developer wrote for each of them.
 */
type DeclaredFunction = (this: unknown, ...args: unknown[]) => unknown;
/**
 * Looks up the function that the build generated for a method that runs its
 * JavaScript when called.
 */
export declare function findDeclaredFunction(functionId: string): DeclaredFunction | undefined;
/**
 * Looks up the function that the build generated for a method that runs its
 * JavaScript when called and gets the execution context, which it takes as
 * its first parameter. The build registers such a function apart from the
 * others, so where it is found is what decides that it gets the context, not
 * anything in the message that calls it.
 */
export declare function findDeclaredFunctionWithExecutionContext(functionId: string): DeclaredFunction | undefined;
/**
 * Looks up the function that the build generated for a method that declares a
 * snippet, which takes the captures and returns the value of the snippet.
 */
export declare function findDeclaredSnippet(functionId: string): DeclaredFunction | undefined;
/**
 * What to call a function in a message: what a developer wrote, which a
 * development bundle registers next to the function itself, and the identifier
 * of the function when it does not, as in production.
 */
export declare function getNameOf(functionId: string): string;
/**
 * The message for a function that the bundle does not have.
 */
export declare function describeMissingFunction(functionId: string): string;
export {};
