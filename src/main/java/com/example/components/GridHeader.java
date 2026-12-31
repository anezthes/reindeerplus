package com.example.components;

import com.example.util.Font;
import com.example.util.HeadingLevel;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

public class GridHeader extends Layout {

    private String title;
    private Layout actions;

    private Component heading;
    private Font.Size headingFontSize;
    private Font.Weight headingFontWeight;

    private Component[] defaultActions;
    private Component[] contextActions;

    private Grid<?> grid;
    private boolean isEmpty;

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
        initStyles();
        initHeading(title, level);
        initActions();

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

    private void initStyles() {
        addClassNames(Padding.End.SMALL, Padding.Start.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(AlignItems.CENTER);
        setJustifyContent(JustifyContent.BETWEEN);
    }

    private void initHeading(String title, HeadingLevel level) {
        this.title = title;
        setHeading(title, level);
        setHeadingFontSize(Font.Size.LARGE);
    }

    private void initActions() {
        this.actions = new Layout();
        this.actions.setGap(Gap.SMALL);
    }

    /**
     * Sets the heading text and semantic level.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.getComponent(title);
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
        if (this.headingFontSize != null) {
            this.heading.removeClassName(this.headingFontSize.getClassName());
        }
        this.heading.addClassNames(fontSize.getClassName());
        this.headingFontSize = fontSize;
    }

    /**
     * Sets the font weight of the heading.
     */
    public void setHeadingFontWeight(Font.Weight fontWeight) {
        if (this.headingFontWeight != null) {
            this.heading.removeClassName(this.headingFontWeight.getClassName());
        }
        this.heading.addClassNames(fontWeight.getClassName());
        this.headingFontWeight = fontWeight;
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
        if (this.defaultActions != null) {
            this.actions.remove(this.defaultActions);
        }
        this.actions.add(components);
        this.defaultActions = components;
        if (this.grid != null) {
            setVisible(this.grid.getSelectedItems().isEmpty(), this.defaultActions);
        }
    }

    /**
     * Sets the context actions displayed when grid items are selected.
     */
    public void setContextActions(Component... components) {
        if (this.contextActions != null) {
            this.actions.remove(this.contextActions);
        }
        this.actions.add(components);
        this.contextActions = components;
        if (this.grid != null) {
            setVisible(!this.grid.getSelectedItems().isEmpty(), this.contextActions);
        }
    }

    /**
     * Updates the header appearance and action visibility based on grid selection.
     */
    private void updateActionsVisibility() {
        int selectedItems = this.grid.getSelectedItems().size();
        boolean isEmpty = selectedItems == 0;

        // Always update the heading
        setHeading(isEmpty ? this.title : selectedItems + " items selected");

        // Update the rest of the UI if the selection state changed
        if (this.isEmpty != isEmpty) {
            if (isEmpty) {
                setHeadingFontSize(Font.Size.LARGE);
                setHeadingFontWeight(Font.Weight.SEMIBOLD);
                removeClassNames(Background.PRIMARY_10);
            } else {
                setHeadingFontSize(Font.Size.MEDIUM);
                setHeadingFontWeight(Font.Weight.NORMAL);
                addClassNames(Background.PRIMARY_10);
            }
            setVisible(isEmpty, this.defaultActions);
            setVisible(!isEmpty, this.contextActions);
            this.isEmpty = isEmpty;
        }
    }

    /**
     * Associates a grid with this header to enable selection-based behavior.
     */
    public void setGrid(Grid<?> grid) {
        this.grid = grid;
        this.grid.addSelectionListener(e -> updateActionsVisibility());
        this.isEmpty = this.grid.getSelectedItems().isEmpty();
    }

    /**
     * Utility method for setting the visibility of multiple components at once.
     */
    private void setVisible(boolean visible, Component... components) {
        if (components != null) {
            for (Component component : components) {
                component.setVisible(visible);
            }
        }
    }

}
