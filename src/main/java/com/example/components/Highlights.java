package com.example.components;

import com.example.util.Breakpoint;
import com.example.util.FlexRowBreakpoint;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;

/**
 * A container for displaying multiple highlights.
 */
public class Highlights extends Layout {

    private FlexRowBreakpoint breakpoint;

    /**
     * Creates a highlights container with a medium breakpoint.
     */
    public Highlights(Highlight... highlights) {
        initStyles();
        add(highlights);
    }

    private void initStyles() {
        setBreakpoint(Breakpoint.MEDIUM);
        setFlexDirection(FlexDirection.COLUMN);
        setFlexWrap(FlexWrap.WRAP);
        setOverflow(Overflow.HIDDEN);
        setWidthFull();
    }

    /**
     * Adds the given highlights and sets them to equal width.
     */
    public void add(Highlight... highlights) {
        for (Highlight highlight : highlights) {
            setFlexBasis("0", highlight);
            setFlexGrow(highlight);
        }
        super.add(highlights);
    }

    /**
     * Applies the given flex-direction breakpoint.
     */
    public void setBreakpoint(Breakpoint breakpoint) {
        if (this.breakpoint != null) {
            removeClassNames(this.breakpoint.getClassName());
        }
        addClassNames(breakpoint.getFlexRowBreakpoint().getClassName());
        this.breakpoint = breakpoint.getFlexRowBreakpoint();
    }

    /**
     * Sets the column gap and removes the base background.
     */
    @Override
    public void setColumnGap(Gap gap) {
        super.setColumnGap(gap);
        removeClassNames(Background.BASE);
    }

    /**
     * Clears the column gap and restores the base background.
     */
    @Override
    public void removeColumnGap() {
        super.removeColumnGap();
        addClassNames(Background.BASE);
    }

    /**
     * Sets the row gap and removes the base background.
     */
    @Override
    public void setRowGap(Gap gap) {
        super.setRowGap(gap);
        removeClassNames(Background.BASE);
    }

    /**
     * Clears the row gap and restores the base background.
     */
    @Override
    public void removeRowGap() {
        super.removeRowGap();
        addClassNames(Background.BASE);
    }
}
