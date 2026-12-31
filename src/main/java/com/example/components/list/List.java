package com.example.components.list;

import com.example.components.HasLayoutStyles;
import com.example.components.Layout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.html.UnorderedList;
import com.vaadin.flow.theme.lumo.LumoUtility.ListStyleType;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

/**
 * An unordered list without bullets, laid out as a grid. See {@code ListTheme} for the available theme variants.
 */
public class List extends UnorderedList implements HasLayoutStyles, HasTheme {

    public List(Component... components) {
        add(components);
        addClassNames(ListStyleType.NONE, Margin.Vertical.NONE, Padding.Start.NONE);
        setDisplay(Layout.Display.GRID);
        setOverflow(Layout.Overflow.HIDDEN);
    }

    /**
     * Sets auto-sizing for grid columns with a minimum width for each column.
     */
    public void setAutoFill(float width, Unit unit) {
        getStyle().set("grid-template-columns", "repeat(auto-fill, minmax(" + width + unit + ", 1fr))");
    }

}
