package com.example.components;

import com.vaadin.flow.component.Component;

/**
 * A convenience class for creating Span elements with CSS class names.
 */
public class Span extends com.vaadin.flow.component.html.Span {

    /**
     * Creates a span with text content and applies the specified CSS class names.
     */
    public Span(String text, String... classNames) {
        super(text);
        addClassNames(classNames);
    }

    /**
     * Creates a span containing the specified child components.
     */
    public Span(Component... components) {
        super(components);
    }

}
