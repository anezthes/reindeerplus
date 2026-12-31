/**
 * Creates a function that reads the given property path from the event or the
 * element, or returns `undefined` when the expression is not such a path. The
 * function returns what the compiled expression would: like it, it throws a
 * `TypeError` when a `.name` segment is read from `null` or `undefined`, and
 * returns `undefined` for the whole path when a `?.name` segment is.
 */
export declare function createPropertyPathExpression(expression: string): ((event: unknown, element: unknown) => unknown) | undefined;
