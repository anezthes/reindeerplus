package com.example.components;

import com.example.util.BadgeVariant;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;

import java.util.stream.Stream;

/**
 * Convenience class for creating badges.
 */
public class Badge extends Span implements HasTheme {

    private Component icon;

    /**
     * Creates an empty badge.
     */
    public Badge() {
        addThemeName("badge");
    }

    /**
     * Creates a badge with text.
     */
    public Badge(String text) {
        this();
        add(new Span(text));
    }

    /**
     * Creates a badge with text and variants.
     */
    public Badge(String text, BadgeVariant... variants) {
        this(text);
        addThemeVariants(variants);
    }

    /**
     * Sets the given Material Symbol as the prefix of this badge.
     */
    public void setPrefix(MaterialSymbol symbol) {
        if (this.icon != null) {
            remove(this.icon);
        }
        this.icon = symbol.create(IconSize.SMALL, Margin.End.XSMALL, Margin.Minus.Start.XSMALL,
                Margin.Minus.Vertical.XSMALL);
        addComponentAsFirst(this.icon);
    }

    /**
     * Adds theme variants to the badge.
     */
    public void addThemeVariants(BadgeVariant... variants) {
        getThemeNames().addAll(Stream.of(variants).map(BadgeVariant::getVariantName).toList());
    }
}
