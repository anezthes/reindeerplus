package com.example.components;

import com.example.util.Breakpoint;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;

/**
 * A container for displaying multiple highlights.
 */
public class Highlights extends Layout {

    /**
     * Creates a highlights container that stacks the highlights below the medium breakpoint.
     */
    public Highlights(Highlight... highlights) {
        setBreakpoint(Breakpoint.MEDIUM);
        setFlexDirection(FlexDirection.COLUMN);
        setFlexWrap(FlexWrap.WRAP);
        setOverflow(Overflow.HIDDEN);
        setWidthFull();
        add(highlights);
    }

    /**
     * Adds the given highlights and sets them to equal width.
     */
    public void add(Highlight... highlights) {
        setFlexBasis("0", highlights);
        setFlexGrow(highlights);
        super.add(highlights);
    }

    /**
     * Sets the breakpoint from which the highlights are placed side by side.
     */
    public void setBreakpoint(Breakpoint breakpoint) {
        removeResponsiveFlexDirection();
        setFlexDirection(breakpoint, FlexDirection.ROW);
    }

    /**
     * Sets the column gap and removes the base background.
     */
    @Override
    public void setColumnGap(Gap gap) {
        super.setColumnGap(gap);
        removeClassName(Background.BASE);
    }

    /**
     * Clears the column gap and restores the base background.
     */
    @Override
    public void removeColumnGap() {
        super.removeColumnGap();
        addClassName(Background.BASE);
    }

    /**
     * Sets the row gap and removes the base background.
     */
    @Override
    public void setRowGap(Gap gap) {
        super.setRowGap(gap);
        removeClassName(Background.BASE);
    }

    /**
     * Clears the row gap and restores the base background.
     */
    @Override
    public void removeRowGap() {
        super.removeRowGap();
        addClassName(Background.BASE);
    }
}
