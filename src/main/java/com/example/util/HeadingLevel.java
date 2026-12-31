package com.example.util;

import com.vaadin.flow.component.Component;

import java.util.function.Supplier;

/**
 * The semantic level of a heading. {@link #NONE} renders a plain span for text that should not be a heading.
 */
public enum HeadingLevel {

    H1(com.vaadin.flow.component.html.H1::new),
    H2(com.vaadin.flow.component.html.H2::new),
    H3(com.vaadin.flow.component.html.H3::new),
    H4(com.vaadin.flow.component.html.H4::new),
    H5(com.vaadin.flow.component.html.H5::new),
    H6(com.vaadin.flow.component.html.H6::new),
    NONE(com.vaadin.flow.component.html.Span::new);

    private final Supplier<Component> supplier;

    HeadingLevel(Supplier<Component> supplier) {
        this.supplier = supplier;
    }

    /**
     * Creates a heading of this level with the given text.
     */
    public Component create(String text) {
        Component component = this.supplier.get();
        component.getElement().setText(text);
        return component;
    }

    /**
     * Creates a heading of this level that takes over the class names and id of the heading it replaces.
     */
    public Component create(String text, Component replaced) {
        Component component = create(text);
        if (replaced != null) {
            component.addClassNames(replaced.getClassNames().toArray(String[]::new));
            replaced.getId().ifPresent(component::setId);
        }
        return component;
    }

}
