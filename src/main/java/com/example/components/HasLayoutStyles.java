package com.example.components;

import com.example.components.Layout.AlignItems;
import com.example.components.Layout.AlignSelf;
import com.example.components.Layout.BoxSizing;
import com.example.components.Layout.ColumnGap;
import com.example.components.Layout.ColumnSpan;
import com.example.components.Layout.Display;
import com.example.components.Layout.FlexDirection;
import com.example.components.Layout.FlexWrap;
import com.example.components.Layout.Gap;
import com.example.components.Layout.GridColumns;
import com.example.components.Layout.JustifyContent;
import com.example.components.Layout.LineClamp;
import com.example.components.Layout.Overflow;
import com.example.components.Layout.Position;
import com.example.components.Layout.RowGap;
import com.example.util.Breakpoint;
import com.example.util.Color;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasStyle;
import com.vaadin.flow.theme.lumo.LumoUtility;

/**
 * Mixin for components whose flexbox and grid layout is controlled with utility classes.
 * <p>
 * Each setter replaces the previous value of its property, so a property never ends up with two conflicting
 * class names.
 */
public interface HasLayoutStyles extends HasStyle {

    /**
     * Sets how flex items are aligned along the cross axis.
     */
    default void setAlignItems(AlignItems alignItems) {
        UtilityClass.set(this, alignItems);
    }

    /**
     * Sets how this element is aligned along the cross axis within its parent.
     */
    default void setAlignSelf(AlignSelf alignSelf) {
        UtilityClass.set(this, alignSelf);
    }

    /**
     * Sets the background color.
     */
    default void setBackground(Color.Background background) {
        UtilityClass.set(this, background);
    }

    /**
     * Removes the background color.
     */
    default void removeBackgroundColor() {
        UtilityClass.remove(this, Color.Background.class);
    }

    /**
     * Sets how the element's total width and height are calculated.
     */
    default void setBoxSizing(BoxSizing boxSizing) {
        UtilityClass.set(this, boxSizing);
    }

    /**
     * Sets the display mode (flex or grid).
     */
    default void setDisplay(Display display) {
        UtilityClass.set(this, display);
    }

    /**
     * Sets the display mode from the given breakpoint up.
     */
    default void setDisplay(Breakpoint breakpoint, Display display) {
        UtilityClass.set(this, breakpoint, display);
    }

    /**
     * Sets the direction flex items are placed in the flex container.
     */
    default void setFlexDirection(FlexDirection flexDirection) {
        UtilityClass.set(this, flexDirection);
    }

    /**
     * Sets the flex direction from the given breakpoint up.
     */
    default void setFlexDirection(Breakpoint breakpoint, FlexDirection flexDirection) {
        UtilityClass.set(this, breakpoint, flexDirection);
    }

    /**
     * Removes the flex directions set for specific breakpoints.
     */
    default void removeResponsiveFlexDirection() {
        for (Breakpoint breakpoint : Breakpoint.values()) {
            UtilityClass.remove(this, breakpoint, FlexDirection.class);
        }
    }

    /**
     * Sets the initial size of the specified components before remaining space is distributed.
     */
    default void setFlexBasis(String flexBasis, Component... components) {
        for (Component component : components) {
            component.getStyle().setFlexBasis(flexBasis);
        }
    }

    /**
     * Makes this element grow to fill available space.
     */
    default void setFlexGrow() {
        addClassName(LumoUtility.Flex.GROW);
    }

    /**
     * Makes the specified components grow to fill available space.
     */
    default void setFlexGrow(Component... components) {
        for (Component component : components) {
            component.addClassName(LumoUtility.Flex.GROW);
        }
    }

    /**
     * Sets whether flex items wrap onto multiple lines.
     */
    default void setFlexWrap(FlexWrap flexWrap) {
        UtilityClass.set(this, flexWrap);
    }

    /**
     * Sets both the column (horizontal) and row (vertical) gap between components.
     */
    default void setGap(Gap gap) {
        setColumnGap(gap);
        setRowGap(gap);
    }

    /**
     * Sets the column (horizontal) gap between components.
     */
    default void setColumnGap(Gap gap) {
        UtilityClass.set(this, gap.getColumnGap());
    }

    /**
     * Sets the row (vertical) gap between components.
     */
    default void setRowGap(Gap gap) {
        UtilityClass.set(this, gap.getRowGap());
    }

    /**
     * Removes both the column (horizontal) and row (vertical) gap between components.
     */
    default void removeGap() {
        removeColumnGap();
        removeRowGap();
    }

    /**
     * Removes the column (horizontal) gap between components.
     */
    default void removeColumnGap() {
        UtilityClass.remove(this, ColumnGap.class);
    }

    /**
     * Removes the row (vertical) gap between components.
     */
    default void removeRowGap() {
        UtilityClass.remove(this, RowGap.class);
    }

    /**
     * Sets the number of grid columns.
     */
    default void setColumns(GridColumns gridColumns) {
        UtilityClass.set(this, gridColumns);
    }

    /**
     * Sets the number of grid columns from the given breakpoint up.
     */
    default void setColumns(Breakpoint breakpoint, GridColumns gridColumns) {
        UtilityClass.set(this, breakpoint, gridColumns);
    }

    /**
     * Sets how many columns the specified components span in a grid layout.
     */
    default void setColumnSpan(ColumnSpan columnSpan, Component... components) {
        for (Component component : components) {
            UtilityClass.set(component, columnSpan);
        }
    }

    /**
     * Sets how items are distributed along the main axis.
     */
    default void setJustifyContent(JustifyContent justifyContent) {
        UtilityClass.set(this, justifyContent);
    }

    /**
     * Limits the text to the given number of lines.
     */
    default void setLineClamp(LineClamp lineClamp) {
        UtilityClass.set(this, lineClamp);
    }

    /**
     * Sets what happens to content that overflows the element.
     */
    default void setOverflow(Overflow overflow) {
        UtilityClass.set(this, overflow);
    }

    /**
     * Sets the positioning method of the element.
     */
    default void setPosition(Position position) {
        UtilityClass.set(this, position);
    }
}
