package com.example.components;

import com.example.util.Font;
import com.example.util.HeadingLevel;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

/**
 * A header for a grid, with a title and actions. When associated with a grid, it switches to a selection state
 * (item count and context actions) while rows are selected.
 */
public class GridHeader extends Layout {

    private final String title;
    private final Layout actions;
    private Component heading;
    private Font.Size headingFontSize = Font.Size.LARGE;
    private Font.Weight headingFontWeight;

    private Component[] defaultActions = {};
    private Component[] contextActions = {};

    private Grid<?> grid;

    /**
     * Creates a grid header with the specified title using the default H2 heading level.
     */
    public GridHeader(String title) {
        this(title, HeadingLevel.H2);
    }

    /**
     * Creates a grid header with the specified title and semantic heading level.
     */
    public GridHeader(String title, HeadingLevel level) {
        this.title = title;

        addClassNames(Padding.End.SMALL, Padding.Start.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(AlignItems.CENTER);
        setJustifyContent(JustifyContent.BETWEEN);

        setHeading(title, level);
        updateHeadingStyles();

        this.actions = new Layout();
        this.actions.setGap(Gap.SMALL);

        add(this.heading, this.actions);
    }

    /**
     * Creates a grid header with the specified title and grid, using the default H2 heading level.
     */
    public GridHeader(String title, Grid<?> grid) {
        this(title, HeadingLevel.H2, grid);
    }

    /**
     * Creates a grid header with the specified title, semantic heading level, and grid.
     */
    public GridHeader(String title, HeadingLevel level, Grid<?> grid) {
        this(title, level);
        setGrid(grid);
    }

    /**
     * Sets the heading text and semantic level. The heading keeps its font size, weight and id.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.create(title, this.heading);
        if (this.heading != null) {
            replace(this.heading, heading);
        }
        this.heading = heading;
    }

    /**
     * Updates the heading text while preserving its current semantic level.
     */
    public void setHeading(String title) {
        this.heading.getElement().setText(title);
    }

    /**
     * Sets the visual font size of the heading.
     */
    public void setHeadingFontSize(Font.Size fontSize) {
        this.headingFontSize = fontSize;
        updateHeadingStyles();
    }

    /**
     * Sets the font weight of the heading.
     */
    public void setHeadingFontWeight(Font.Weight fontWeight) {
        this.headingFontWeight = fontWeight;
        updateHeadingStyles();
    }

    /**
     * Sets the HTML ID attribute for the heading element.
     */
    public void setHeadingId(String id) {
        this.heading.setId(id);
    }

    /**
     * Sets the default actions displayed when no grid items are selected.
     */
    public void setDefaultActions(Component... components) {
        this.actions.remove(this.defaultActions);
        this.actions.add(components);
        this.defaultActions = components;
        updateActionsVisibility();
    }

    /**
     * Sets the context actions displayed when grid items are selected.
     */
    public void setContextActions(Component... components) {
        this.actions.remove(this.contextActions);
        this.actions.add(components);
        this.contextActions = components;
        updateActionsVisibility();
    }

    /**
     * Associates a grid with this header to enable selection-based behavior.
     */
    public void setGrid(Grid<?> grid) {
        this.grid = grid;
        this.grid.addSelectionListener(e -> updateSelectionState());
        updateSelectionState();
    }

    /**
     * Updates the heading, appearance and actions to reflect the grid's selection.
     */
    private void updateSelectionState() {
        int selectedItems = this.grid.getSelectedItems().size();

        setHeading(hasSelection() ? selectedItems + (selectedItems == 1 ? " item selected" : " items selected") : this.title);
        setClassName(Background.PRIMARY_10, hasSelection());
        updateHeadingStyles();
        updateActionsVisibility();
    }

    private boolean hasSelection() {
        return this.grid != null && !this.grid.getSelectedItems().isEmpty();
    }

    /**
     * The selection count is displayed in a smaller, regular font instead of the heading's own size and weight.
     */
    private void updateHeadingStyles() {
        UtilityClass.set(this.heading, hasSelection() ? Font.Size.MEDIUM : this.headingFontSize);
        if (hasSelection()) {
            UtilityClass.set(this.heading, Font.Weight.NORMAL);
        } else if (this.headingFontWeight != null) {
            UtilityClass.set(this.heading, this.headingFontWeight);
        } else {
            UtilityClass.remove(this.heading, Font.Weight.class);
        }
    }

    private void updateActionsVisibility() {
        boolean hasSelection = hasSelection();
        for (Component action : this.defaultActions) {
            action.setVisible(!hasSelection);
        }
        for (Component action : this.contextActions) {
            action.setVisible(hasSelection);
        }
    }

}
