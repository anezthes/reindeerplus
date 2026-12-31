package com.example.components;

import com.example.util.HeadingLevel;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A placeholder for a view or section without content: a heading and a description, with an optional icon or
 * other media above them and actions below.
 */
public class EmptyState extends Layout {

    private Component media;
    private Component heading;

    /**
     * Creates an empty state with an H2 heading level.
     */
    public EmptyState(String title, String description, Component... actions) {
        this(title, HeadingLevel.H2, description, actions);
    }

    /**
     * Creates an empty state with a custom heading level.
     */
    public EmptyState(String title, HeadingLevel level, String description, Component... actions) {
        addClassNames(Padding.LARGE, TextAlignment.CENTER);
        setAlignItems(AlignItems.CENTER);
        setFlexDirection(FlexDirection.COLUMN);
        setJustifyContent(JustifyContent.CENTER);

        setHeading(title, level);
        this.heading.addClassNames(FontSize.MEDIUM, FontWeight.MEDIUM);

        // Line breaks in the description are kept
        Paragraph paragraph = new Paragraph(description);
        paragraph.addClassNames(FontSize.SMALL, Margin.Vertical.NONE, TextColor.SECONDARY, Whitespace.PRE_LINE);

        add(this.heading, paragraph);

        if (actions.length > 0) {
            Layout layout = new Layout(actions);
            layout.addClassNames(Margin.Top.MEDIUM);
            layout.setFlexWrap(FlexWrap.WRAP);
            layout.setGap(Gap.SMALL);
            layout.setJustifyContent(JustifyContent.CENTER);
            add(layout);
        }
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
     * Sets the given symbol as the icon above the heading.
     */
    public void setIcon(MaterialSymbol symbol) {
        setMedia(symbol.create(Background.CONTRAST_5, BorderRadius.LARGE, Padding.SMALL));
    }

    /**
     * Sets the given component above the heading, in place of an icon.
     */
    public void setMedia(Component media) {
        if (this.media != null) {
            remove(this.media);
        }
        media.addClassNames(Margin.Bottom.MEDIUM);
        addComponentAsFirst(media);
        this.media = media;
    }

}
