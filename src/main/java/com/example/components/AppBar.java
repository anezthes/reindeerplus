package com.example.components;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.html.Header;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

public class AppBar extends Header implements HasTheme {

    private Layout start;
    private Layout middle;
    private Layout end;

    /**
     * Creates an app bar with components in the start area.
     */
    public AppBar(Component... components) {
        initStyles();
        initStart();
        initMiddle();
        initEnd();

        add(this.start, this.middle, this.end);
        addToStart(components);
    }

    private void initStyles() {
        addClassNames(Background.BASE, BoxSizing.BORDER, Display.FLEX, Gap.LARGE, Height.XLARGE,
                Padding.Horizontal.MEDIUM, Width.FULL);
    }

    private void initStart() {
        this.start = new Layout();
        this.start.setAlignItems(Layout.AlignItems.CENTER);
        this.start.setGap(Layout.Gap.LARGE);
        this.start.setOverflow(Layout.Overflow.HIDDEN);
    }

    private void initMiddle() {
        this.middle = new Layout();
        this.middle.setAlignItems(Layout.AlignItems.CENTER);
        this.middle.setFlexGrow();
        this.middle.setJustifyContent(Layout.JustifyContent.CENTER);
    }

    private void initEnd() {
        this.end = new Layout();
        this.end.setAlignItems(Layout.AlignItems.CENTER);
        this.end.setGap(Layout.Gap.SMALL);
    }

    /**
     * Adds components to the start area.
     */
    public void addToStart(Component... components) {
        this.start.add(components);
    }

    /**
     * Adds component to the start area at the given index.
     */
    public void addToStart(int index, Component component) {
        this.start.addComponentAtIndex(index, component);
    }

    /**
     * Adds components to the middle area.
     */
    public void addToMiddle(Component... components) {
        this.middle.add(components);
    }

    /**
     * Adds component to the middle area at the given index.
     */
    public void addToMiddle(int index, Component component) {
        this.middle.addComponentAtIndex(index, component);
    }

    /**
     * Adds components to the end area.
     */
    public void addToEnd(Component... components) {
        this.end.add(components);
    }

    /**
     * Adds component to the end area at the given index.
     */
    public void addToEnd(int index, Component component) {
        this.end.addComponentAtIndex(index, component);
    }

}
