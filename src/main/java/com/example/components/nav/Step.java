package com.example.components.nav;

import com.example.components.MaterialSymbol;
import com.example.util.Breakpoint;
import com.example.util.Utility;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.ListItem;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.router.AfterNavigationEvent;
import com.vaadin.flow.router.AfterNavigationObserver;
import com.vaadin.flow.router.RouterLink;
import com.vaadin.flow.theme.lumo.LumoUtility.*;
import com.vaadin.flow.theme.lumo.LumoUtility.Overflow;
import com.vaadin.flow.theme.lumo.LumoUtility.TextOverflow;
import com.vaadin.flow.theme.lumo.LumoUtility.Whitespace;

/**
 * A single step in a stepper component that shows progress through a multi-step process.
 */
public class Step extends ListItem implements AfterNavigationObserver, HasTheme {

    private RouterLink link;
    private Div circle;
    private Div layout;
    private Span label;
    private Span description;
    private Stepper.Orientation orientation;
    private boolean small;
    private State state;

    /**
     * Creates a step with label, description, and navigation target.
     */
    public Step(String label, String description, Class<? extends Component> navigationTarget) {
        initStyles();
        initCircle();
        initLabel(label);
        initDescription(description);
        initLayout();
        initLink(navigationTarget);

        add(this.link);

        // Default state
        setState(State.INACTIVE);
    }

    /**
     * Creates a step with label and navigation target.
     */
    public Step(String label, Class<? extends Component> navigationTarget) {
        this(label, "", navigationTarget);
    }

    private void initStyles() {
        addClassNames(MinWidth.NONE, Position.RELATIVE);
    }

    private void initCircle() {
        this.circle = new Div();
    }

    private void initLabel(String labelText) {
        this.label = new Span(labelText);
    }

    private void initDescription(String descriptionText) {
        this.description = new Span(descriptionText);
    }

    private void initLayout() {
        this.layout = new Div(this.label, this.description);
        this.layout.addClassNames(Display.FLEX, FlexDirection.COLUMN, Overflow.HIDDEN);
    }

    private void initLink(Class<? extends Component> navigationTarget) {
        this.link = new RouterLink();
        this.link.add(this.circle, this.layout);
        if (navigationTarget != null) this.link.setRoute(navigationTarget);

    }

    /**
     * Sets the orientation of the step for styling purposes.
     */
    public void setOrientation(Stepper.Orientation orientation) {
        this.orientation = orientation;
        updateClassNames();
    }

    /**
     * Sets whether the step should use a compact size.
     */
    public void setSmall(boolean small) {
        this.small = small;
        updateClassNames();
    }

    /**
     * Sets the current state of the step.
     */
    public void setState(State state) {
        this.state = state;
        updateClassNames();
    }

    private void updateClassNames() {
        updateLinkClassNames();
        updateCircleIcon();
        updateCircleClassNames();
        updateLabelClassNames();
        updateDescriptionClassNames();
    }

    private void updateLinkClassNames() {
        this.link.getClassNames().clear();
        this.link.addClassNames(AlignItems.CENTER, Display.FLEX, Padding.SMALL, Utility.TextDecoration.Hover.NONE);

        if (this.small) {
            this.link.addClassNames(Gap.SMALL);
        } else {
            this.link.addClassNames(Gap.MEDIUM);
        }
    }

    private void updateCircleIcon() {
        this.circle.removeAll();

        if (this.state == State.COMPLETE) {
            this.circle.add(MaterialSymbol.CHECK.create());
        } else if (this.state == State.ERROR) {
            this.circle.add(MaterialSymbol.ERROR.create());
        }
    }

    private void updateCircleClassNames() {
        this.circle.getClassNames().clear();
        this.circle.addClassNames(AlignItems.CENTER, Border.ALL, BorderRadius.FULL, BoxSizing.BORDER, Display.FLEX,
                Flex.SHRINK_NONE, FontWeight.MEDIUM, JustifyContent.CENTER);

        if (this.small) {
            this.circle.addClassNames(FontSize.XSMALL, Height.XSMALL, Width.XSMALL);
        } else {
            this.circle.addClassNames(FontSize.SMALL, Height.MEDIUM, Width.MEDIUM);
        }

        switch (this.state) {
            case ACTIVE ->
                    this.circle.addClassNames(Background.BASE, BorderColor.PRIMARY, Utility.Border.WIDTH_2,
                            TextColor.PRIMARY);
            case COMPLETE ->
                    this.circle.addClassNames(Background.PRIMARY, BorderColor.PRIMARY, TextColor.PRIMARY_CONTRAST);
            case ERROR -> this.circle.addClassNames(Background.ERROR, BorderColor.ERROR, TextColor.ERROR_CONTRAST);
            case INACTIVE -> this.circle.addClassNames(Background.BASE, BorderColor.CONTRAST_30, TextColor.SECONDARY);
        }
    }

    private void updateLabelClassNames() {
        this.label.getClassNames().clear();
        this.label.addClassNames(FontWeight.MEDIUM);

        if (this.orientation != null && this.orientation.equals(Stepper.Orientation.HORIZONTAL)) {
            this.label.addClassNames(Breakpoint.LARGE.prefix(TextOverflow.ELLIPSIS),
                    Breakpoint.LARGE.prefix(Overflow.HIDDEN), Breakpoint.LARGE.prefix(Whitespace.NOWRAP));
        }

        if (this.small) {
            this.label.addClassNames(FontSize.SMALL);
        }

        switch (state) {
            case ACTIVE -> this.label.addClassName(TextColor.PRIMARY);
            case COMPLETE -> this.label.addClassName(TextColor.BODY);
            case ERROR -> this.label.addClassName(TextColor.ERROR);
            case INACTIVE -> this.label.addClassName(TextColor.SECONDARY);
        }
    }

    private void updateDescriptionClassNames() {
        this.description.getClassNames().clear();
        this.description.addClassNames(TextColor.SECONDARY);

        if (this.orientation != null && this.orientation.equals(Stepper.Orientation.HORIZONTAL)) {
            this.description.addClassNames(Breakpoint.LARGE.prefix(TextOverflow.ELLIPSIS),
                    Breakpoint.LARGE.prefix(Overflow.HIDDEN), Breakpoint.LARGE.prefix(Whitespace.NOWRAP));
        }

        if (this.small) {
            this.description.addClassNames(FontSize.XSMALL);
        } else {
            this.description.addClassNames(FontSize.SMALL);
        }
    }

    /**
     * Updates the step's active state based on the current navigation location.
     */
    @Override
    public void afterNavigation(AfterNavigationEvent event) {
        if (this.link.getHref().equals(event.getLocation().getPath())) {
            this.link.getElement().setAttribute("aria-current", "step");
            setState(State.ACTIVE);
        } else {
            this.link.getElement().removeAttribute("aria-current");
            // TODO: Check if COMPLETE, ERROR, etc.
            // setState(State.INACTIVE);
        }
    }

    /**
     * Represents the different visual states a step can be in.
     */
    public enum State {
        ACTIVE,
        COMPLETE,
        ERROR,
        INACTIVE
    }
}
