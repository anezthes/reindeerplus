package com.example.components;

import com.example.util.Utility;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.theme.lumo.LumoUtility;
import com.vaadin.flow.theme.lumo.LumoUtility.Accessibility;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignContent;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.Transition;
import com.vaadin.flow.theme.lumo.LumoUtility.Whitespace;

/**
 * A toolbar for a grid, for example its search field and filters. While rows are selected, a second toolbar with
 * the number of selected rows and the actions for them fades in over it.
 * <p>
 * Only one of the two is interactive at a time. The other one is inert, which keeps it out of the tab order, away
 * from assistive technology and unresponsive to clicks.
 */
public class GridToolbar extends Layout {

    private final Layout content;
    private final Layout selection;
    private final Layout selectionActions;
    private final Span selectionCount;
    private final Span status;

    /**
     * Creates a toolbar for the given grid with the components to show while no rows are selected.
     */
    public GridToolbar(Grid<?> grid, Component... components) {
        setPosition(Position.RELATIVE);

        this.content = new Layout(components);
        this.content.addClassNames(Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        this.content.setAlignItems(AlignItems.CENTER);
        this.content.setFlexGrow();
        this.content.setFlexWrap(FlexWrap.WRAP);
        this.content.setGap(Gap.SMALL);

        Button clear = new Button(MaterialSymbol.CLOSE.create(), e -> grid.deselectAll());
        clear.addThemeVariants(ButtonVariant.LUMO_ICON, ButtonVariant.LUMO_TERTIARY);
        clear.setAriaLabel("Clear selection");
        clear.setTooltipText("Clear selection");

        this.selectionCount = new Span("", FontWeight.MEDIUM, Whitespace.NOWRAP);

        this.selectionActions = new Layout();
        this.selectionActions.addClassNames(Margin.Start.AUTO);
        this.selectionActions.setGap(Gap.SMALL);

        Layout tint = new Layout(clear, this.selectionCount, this.selectionActions);
        tint.addClassNames(AlignContent.CENTER, Background.PRIMARY_10, Padding.End.MEDIUM, Padding.Start.SMALL);
        tint.setAlignItems(AlignItems.CENTER);
        tint.setFlexGrow();
        tint.setFlexWrap(FlexWrap.WRAP);
        tint.setGap(Gap.SMALL);

        // Covers the default toolbar. The base color keeps that toolbar from showing through the tint.
        this.selection = new Layout(tint);
        this.selection.addClassNames(Background.BASE, LumoUtility.Position.Bottom.NONE,
                LumoUtility.Position.End.NONE, LumoUtility.Position.Start.NONE, LumoUtility.Position.Top.NONE,
                Transition.OPACITY);
        this.selection.getElement().setAttribute("aria-label", "Selected rows");
        this.selection.getElement().setAttribute("role", "group");
        this.selection.setPosition(Position.ABSOLUTE);

        // Announces the selection, as the change of toolbar is visual only
        this.status = new Span("", Accessibility.SCREEN_READER_ONLY);
        this.status.getElement().setAttribute("role", "status");

        add(this.content, this.selection, this.status);

        grid.addSelectionListener(e -> updateSelection(e.getAllSelectedItems().size(), true));
        updateSelection(grid.getSelectedItems().size(), false);
    }

    /**
     * Sets the actions to show while rows are selected.
     */
    public void setSelectionActions(Component... components) {
        this.selectionActions.removeAll();
        this.selectionActions.add(components);
    }

    private void updateSelection(int selectedRows, boolean announce) {
        boolean hasSelection = selectedRows > 0;
        setInert(this.content, hasSelection);
        setInert(this.selection, !hasSelection);
        this.selection.setClassName(Utility.Opacity.NONE, !hasSelection);

        if (hasSelection) {
            String text = selectedRows + " selected";
            this.selectionCount.setText(text);
            this.status.setText(text);
        } else if (announce) {
            this.status.setText("Selection cleared");
            // Keeps the focus in the toolbar if it was in the selection toolbar, for example on one of its actions
            getElement().executeJs("if ($0.contains(document.activeElement)) $1.firstElementChild?.focus()",
                    this.selection, this.content);
        }
    }

    private void setInert(Component component, boolean inert) {
        if (inert) {
            component.getElement().setAttribute("inert", true);
        } else {
            component.getElement().removeAttribute("inert");
        }
    }
}
