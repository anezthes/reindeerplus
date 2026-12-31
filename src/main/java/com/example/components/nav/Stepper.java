package com.example.components.nav;

import com.example.theme.StepperTheme;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.html.Nav;
import com.vaadin.flow.component.html.UnorderedList;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A stepper component that displays a sequence of steps in a multi-step process.
 */
public class Stepper extends Nav implements HasTheme {

    private UnorderedList list;
    private Orientation orientation;

    /**
     * Creates a stepper with the specified steps.
     */
    public Stepper(Step... steps) {
        initStyles();
        initList(steps);

        add(this.list);

        // Default orientation
        setOrientation(Orientation.VERTICAL);
    }

    private void initStyles() {
        addClassName("stepper");
    }

    private void initList(Step... steps) {
        this.list = new UnorderedList(steps);
        this.list.addClassNames(Display.FLEX, FlexDirection.COLUMN, Gap.Column.LARGE, ListStyleType.NONE,
                Margin.Vertical.NONE, Padding.Start.NONE);
    }

    /**
     * Adds steps to the stepper.
     */
    public void add(Step... steps) {
        this.list.add(steps);
    }

    /**
     * Sets the orientation of the stepper.
     */
    public void setOrientation(Orientation orientation) {
        if (this.orientation != null) {
            removeThemeName(this.orientation.name().toLowerCase());
        }
        addThemeName(orientation.name().toLowerCase());
        this.orientation = orientation;

        if (orientation.equals(Orientation.HORIZONTAL)) {
            this.list.addClassNames(AlignItems.Breakpoint.Large.CENTER, FlexDirection.Breakpoint.Large.ROW);
        } else {
            this.list.removeClassNames(AlignItems.Breakpoint.Large.CENTER, FlexDirection.Breakpoint.Large.ROW);
        }

        this.list.getChildren().forEach(component -> ((Step) component).setOrientation(orientation));
    }

    /**
     * Sets whether the stepper should use a compact size.
     */
    public void setSmall(boolean small) {
        if (small) {
            addThemeName(StepperTheme.SMALL);
        } else {
            removeThemeName(StepperTheme.SMALL);
        }

        this.list.getChildren().forEach(component -> ((Step) component).setSmall(small));
    }

    /**
     * Sets the state of a specific step.
     */
    public void setState(Step.State state, Step step) {
        step.setState(state);
    }

    /**
     * Defines the possible orientations for the stepper.
     */
    public enum Orientation {
        HORIZONTAL,
        VERTICAL
    }

    /**
     * Defines the possible sizes for the stepper.
     */
    public enum Size {
        SMALL,
        MEDIUM
    }
}
