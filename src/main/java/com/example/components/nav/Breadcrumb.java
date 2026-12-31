package com.example.components.nav;

import com.vaadin.flow.component.html.Nav;
import com.vaadin.flow.component.html.OrderedList;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A breadcrumb navigation component that displays a hierarchical path of pages.
 */
public class Breadcrumb extends Nav {

    private OrderedList list;

    /**
     * Creates an empty breadcrumb navigation.
     */
    public Breadcrumb() {
        initAccessibility();
        initStyles();
        initList();

        add(this.list);
    }

    /**
     * Creates a breadcrumb navigation with the specified items.
     */
    public Breadcrumb(BreadcrumbItem... items) {
        this();
        this.list.add(items);
    }

    private void initAccessibility() {
        setAriaLabel("Breadcrumb");
    }

    private void initStyles() {
        addClassName("breadcrumb");
    }

    private void initList() {
        this.list = new OrderedList();
        this.list.addClassNames(Display.FLEX, FontSize.SMALL, ListStyleType.NONE, Margin.Vertical.NONE,
                Padding.Start.NONE);
    }

    /**
     * Adds breadcrumb items to the navigation.
     */
    public void add(BreadcrumbItem... items) {
        this.list.add(items);
    }

    /**
     * Removes breadcrumb items from the navigation.
     */
    public void remove(BreadcrumbItem... items) {
        this.list.remove(items);
    }

    /**
     * Removes all breadcrumb items from the navigation.
     */
    @Override
    public void removeAll() {
        this.list.removeAll();
    }
}
