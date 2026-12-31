package com.example.components;

import com.example.util.Color;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.avatar.AvatarVariant;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.component.icon.Icon;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A compact label component for displaying tags with optional prefix icons or avatars.
 * Commonly used for categorization, status indicators, and metadata display.
 */
public class Tag extends Span {

    private final Layout prefix;

    /**
     * Creates a tag with a custom prefix component, text, and color.
     */
    public Tag(Component prefix, String text, Color.Text color) {
        addClassNames(AlignItems.CENTER, Display.FLEX, FontSize.SMALL, Gap.SMALL);
        setTextColor(color);

        this.prefix = new Layout();
        setPrefix(prefix);

        add(this.prefix, new Text(text));
    }

    /**
     * Creates a tag with a custom prefix component and text using secondary color.
     */
    public Tag(Component prefix, String text) {
        this(prefix, text, Color.Text.SECONDARY);
    }

    /**
     * Creates a tag with a Material Symbol icon, text, and color.
     */
    public Tag(MaterialSymbol symbol, String text, Color.Text color) {
        this(createIcon(symbol), text, color);
    }

    /**
     * Creates a tag with a Material Symbol icon and text using secondary color.
     */
    public Tag(MaterialSymbol symbol, String text) {
        this(symbol, text, Color.Text.SECONDARY);
    }

    /**
     * Creates a simple tag with text only using secondary color.
     */
    public Tag(String text) {
        this((Component) null, text, Color.Text.SECONDARY);
    }

    private static Component createIcon(MaterialSymbol symbol) {
        return symbol.create(IconSize.SMALL);
    }

    /**
     * Sets the prefix components displayed before the tag text.
     * Icons and avatars are automatically sized appropriately for tags.
     */
    public void setPrefix(Component... components) {
        this.prefix.setContent(components);
        this.prefix.getChildren().forEach(component -> {
            if (component instanceof Icon) {
                component.addClassNames(IconSize.SMALL);
            } else if (component instanceof Avatar avatar) {
                avatar.addThemeVariants(AvatarVariant.LUMO_XSMALL);
            }
        });
    }

    /**
     * Sets the text color of the tag.
     */
    public void setTextColor(Color.Text color) {
        UtilityClass.set(this, color);
    }

}
