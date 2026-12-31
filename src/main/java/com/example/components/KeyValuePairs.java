package com.example.components;

import com.example.util.Breakpoint;
import com.example.util.Color;
import com.example.theme.KeyValuePairsTheme;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.html.DescriptionList;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;

import java.util.function.Consumer;

/**
 * A container for multiple KeyValuePair components with grid layout support.
 * Provides convenient methods to configure all contained pairs at once.
 */
public class KeyValuePairs extends DescriptionList implements HasLayoutStyles, HasTheme {

    /**
     * Theme variant for alternating background colors.
     */

    /**
     * Creates a container with the specified key-value pairs.
     */
    public KeyValuePairs(KeyValuePair... pairs) {
        addClassNames(Margin.Vertical.NONE);
        setBackground(Color.Background.BASE);
        setDisplay(Layout.Display.GRID);
        add(pairs);
    }

    /**
     * Sets the breakpoint below which keys are positioned on top.
     * Only applies to {@link KeyValuePair.KeyPosition#SIDE}; otherwise keys are always on top.
     */
    public void setBreakpoint(Breakpoint breakpoint) {
        forEachPair(pair -> pair.setBreakpoint(breakpoint));
    }

    /**
     * Removes the breakpoint.
     */
    public void removeBreakpoint() {
        forEachPair(KeyValuePair::removeBreakpoint);
    }

    /**
     * Sets the key position of each KeyValuePair.
     */
    public void setKeyPosition(KeyValuePair.KeyPosition keyPosition) {
        forEachPair(pair -> pair.setKeyPosition(keyPosition));
    }

    /**
     * Sets the key width for each KeyValuePair.
     */
    public void setKeyWidth(float width, Unit unit) {
        forEachPair(pair -> pair.setKeyWidth(width, unit));
    }

    /**
     * Maximises the key's width for each KeyValuePair.
     */
    public void setKeyWidthFull() {
        forEachPair(KeyValuePair::setKeyWidthFull);
    }

    /**
     * Removes the horizontal padding of each KeyValuePair.
     */
    public void removeHorizontalPadding() {
        forEachPair(KeyValuePair::removeHorizontalPadding);
    }

    /**
     * Sets a background color on every other KeyValuePair if true.
     */
    public void setStripes(boolean stripes) {
        setThemeName(KeyValuePairsTheme.STRIPES, stripes);
    }

    private void forEachPair(Consumer<KeyValuePair> action) {
        getChildren()
                .filter(KeyValuePair.class::isInstance)
                .map(KeyValuePair.class::cast)
                .forEach(action);
    }

}
