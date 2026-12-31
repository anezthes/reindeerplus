package com.example.components;

import com.example.util.HeadingLevel;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A placeholder for a view or section without content, with a heading, description and call to action.
 */
public class EmptyState extends Layout {

    private Component icon;
    private Component heading;
    private Paragraph paragraph;
    private Button button;

    /**
     * Creates an empty state with an H2 heading level.
     */
    public EmptyState(String title, String description, String cta) {
        this(title, HeadingLevel.H2, description, cta);
    }

    /**
     * Creates an empty state with a custom heading level.
     */
    public EmptyState(String title, HeadingLevel level, String description, String cta) {
        initStyles();
        initHeading(title, level);
        initDescription(description);
        initButton(cta);

        add(this.heading, this.paragraph, this.button);
    }

    private void initStyles() {
        addClassNames(Padding.XLARGE);
        setAlignItems(AlignItems.CENTER);
        setFlexDirection(FlexDirection.COLUMN);
        setJustifyContent(JustifyContent.CENTER);
    }

    private void initHeading(String title, HeadingLevel level) {
        setHeading(title, level);
        this.heading.addClassNames(FontSize.LARGE);
    }

    private void initDescription(String description) {
        this.paragraph = new Paragraph(description);
        this.paragraph.addClassNames(FontSize.SMALL, TextColor.SECONDARY, Margin.Bottom.NONE);
    }

    private void initButton(String cta) {
        this.button = new Button(cta, MaterialSymbol.ADD.create());
        this.button.addThemeVariants(ButtonVariant.LUMO_PRIMARY);
        this.button.addClassName(Margin.Top.LARGE);
    }

    /**
     * Sets the heading to the given title and level.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.create(title, this.heading);
        if (this.heading != null) {
            replace(this.heading, heading);
        }
        this.heading = heading;
    }

    /**
     * Sets the given component as the icon of this empty state.
     */
    public void setIcon(Component icon) {
        if (this.icon != null) {
            remove(this.icon);
        }
        icon.addClassNames(IconSize.LARGE, Margin.Bottom.MEDIUM, TextColor.SECONDARY);
        addComponentAsFirst(icon);
        this.icon = icon;
    }

}
