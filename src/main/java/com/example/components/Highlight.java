package com.example.components;

import com.example.util.Font;
import com.example.util.HeadingLevel;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

public class Highlight extends Layout {

    // Components
    private Layout prefix;
    private Component value;
    private Layout details;
    private Layout column;
    private Layout suffix;
    // Style
    private Font.Size valueFontSize;
    private Component heading;

    /**
     * Creates a highlight with a heading and value.
     */
    public Highlight(String heading, String value) {
        initStyles();
        initPrefix();
        initHeading(heading);
        initValue(value);
        initDetails();
        initColumn();
        initSuffix();

        add(this.prefix, this.column, this.suffix);
    }

    /**
     * Creates a highlight with a prefix, heading and value.
     */
    public Highlight(Component prefix, String heading, String value) {
        this(heading, value);
        setPrefix(prefix);
    }

    /**
     * Creates a highlight with a heading, value and suffix.
     */
    public Highlight(String heading, String value, Component suffix) {
        this(heading, value);
        setSuffix(suffix);
    }

    /**
     * Creates a highlight with a prefix, heading, value, and suffix.
     */
    public Highlight(Component prefix, String heading, String value, Component suffix) {
        this(heading, value);
        setPrefix(prefix);
        setSuffix(suffix);
    }

    private void initStyles() {
        addClassNames(Background.BASE, Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(AlignItems.CENTER);
        setGap(Gap.MEDIUM);
        setPosition(Position.RELATIVE);
    }

    private void initPrefix() {
        this.prefix = new Layout();
        this.prefix.setVisible(false);
    }

    private void initHeading(String heading) {
        setHeading(heading, HeadingLevel.H3);
    }

    private void initValue(String value) {
        this.value = new Span(value);
        this.value.addClassNames(FontWeight.MEDIUM);
        setValueFontSize(Font.Size.XLARGE);
    }

    private void initDetails() {
        this.details = new Layout();
        this.details.setFlexWrap(FlexWrap.WRAP);
        this.details.setGap(Gap.SMALL);
        this.details.setVisible(false);
    }

    private void initColumn() {
        this.column = new Layout(this.heading, this.value, this.details);
        this.column.addClassNames(Padding.Vertical.XSMALL);
        this.column.setFlexDirection(FlexDirection.COLUMN);
        this.column.setFlexGrow();
    }

    private void initSuffix() {
        this.suffix = new Layout();
        this.suffix.setVisible(false);
    }

    /**
     * Adds the given components as the prefix for this highlight.
     */
    public void setPrefix(Component... components) {
        set(this.prefix, components);
    }

    /**
     * Sets the heading text & level.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.getComponent(title);
        heading.addClassNames(FontSize.SMALL, FontWeight.NORMAL, LineHeight.MEDIUM, TextColor.SECONDARY);
        if (this.heading != null) {
            this.column.replace(this.heading, heading);
        }
        this.heading = heading;
    }

    /**
     * Sets the value text.
     */
    public void setValue(String value) {
        this.value.getElement().setText(value);
    }

    /**
     * Sets the value font size.
     */
    public void setValueFontSize(Font.Size fontSize) {
        if (this.valueFontSize != null) {
            this.value.removeClassName(this.valueFontSize.getClassName());
        }
        this.value.addClassNames(fontSize.getClassName());
        this.valueFontSize = fontSize;
    }

    /**
     * Sets the given components as the details for this highlight.
     */
    public void setDetails(Component... components) {
        set(this.details, components);
    }

    /**
     * Sets the given components as the suffix for this highlight.
     */
    public void setSuffix(Component... components) {
        set(this.suffix, components);
    }

    /**
     * Utility method for setting components in a layout.
     */
    private void set(Layout layout, Component... components) {
        layout.removeAll();
        layout.add(components);
        layout.setVisible(layout.getComponentCount() > 0);
    }

}
