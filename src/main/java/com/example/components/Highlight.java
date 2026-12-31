package com.example.components;

import com.example.util.Font;
import com.example.util.HeadingLevel;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A key figure with a heading, and optional prefix, details and suffix.
 */
public class Highlight extends Layout {

    private Layout prefix;
    private Component value;
    private Layout details;
    private Layout column;
    private Layout suffix;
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
        this.heading.addClassNames(FontSize.SMALL, FontWeight.NORMAL, LineHeight.MEDIUM, TextColor.SECONDARY);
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
        this.prefix.setContent(components);
    }

    /**
     * Sets the heading text & level.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.create(title, this.heading);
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
        UtilityClass.set(this.value, fontSize);
    }

    /**
     * Sets the given components as the details for this highlight.
     */
    public void setDetails(Component... components) {
        this.details.setContent(components);
    }

    /**
     * Sets the given components as the suffix for this highlight.
     */
    public void setSuffix(Component... components) {
        this.suffix.setContent(components);
    }

}
