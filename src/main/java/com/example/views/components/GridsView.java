package com.example.views.components;

import com.example.components.GridHeader;
import com.example.components.GridToolbar;
import com.example.components.Item;
import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.Span;
import com.example.theme.ItemTheme;
import com.example.util.HeadingLevel;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.avatar.AvatarVariant;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.ContextMenuPosition;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.grid.GridVariant;
import com.vaadin.flow.component.grid.dataview.GridListDataView;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.data.value.ValueChangeMode;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.LineHeight;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

import java.util.ArrayList;
import java.util.List;

@PageTitle("Grids")
@Route(value = "grids", layout = MainLayout.class)
public class GridsView extends ComponentView {

    private record Member(String name, String email, String role, String location, String status) {
    }

    private static final List<Member> MEMBERS = List.of(
            new Member("Nadia Rahman", "nadia.rahman@example.com", "Admin", "Helsinki", "Active"),
            new Member("Tomas Virtanen", "tomas.virtanen@example.com", "Editor", "Turku", "Active"),
            new Member("Priya Nair", "priya.nair@example.com", "Editor", "Berlin", "Invited"),
            new Member("Marcus Bell", "marcus.bell@example.com", "Viewer", "London", "Active"),
            new Member("Sofia Moreau", "sofia.moreau@example.com", "Viewer", "Paris", "Suspended"),
            new Member("Ingrid Larsen", "ingrid.larsen@example.com", "Editor", "Oslo", "Active"),
            new Member("Daniel Okafor", "daniel.okafor@example.com", "Admin", "Berlin", "Invited"),
            new Member("Emily Johnson", "emily.johnson@example.com", "Viewer", "London", "Active")
    );

    private final TextField search = new TextField();
    private final Select<String> role = createFilter("Role", "All roles", "Admin", "Editor", "Viewer");
    private final Select<String> status = createFilter("Status", "All statuses", "Active", "Invited", "Suspended");

    public GridsView() {
        addH2("Header, toolbar and selection actions");
        addPreview(createGridExample());
    }

    private Component createGridExample() {
        Grid<Member> grid = new Grid<>();
        grid.addThemeVariants(GridVariant.LUMO_NO_BORDER);
        grid.setAllRowsVisible(true);
        grid.setSelectionMode(Grid.SelectionMode.MULTI);
        grid.addComponentColumn(this::createMember).setHeader("Name").setAutoWidth(true).setFlexGrow(1);
        List<Grid.Column<Member>> optionalColumns = List.of(
                grid.addColumn(Member::role).setHeader("Role"),
                grid.addColumn(Member::location).setHeader("Location"),
                grid.addComponentColumn(this::createStatus).setHeader("Status").setAutoWidth(true)
        );
        grid.addComponentColumn(member -> createRowMenu(member)).setAutoWidth(true).setFlexGrow(0);

        List<Member> members = new ArrayList<>(MEMBERS);
        GridListDataView<Member> dataView = grid.setItems(members);
        dataView.setFilter(this::matchesFilters);

        Button export = new Button("Export", MaterialSymbol.DOWNLOAD.create());

        Button add = new Button("Add member", MaterialSymbol.ADD.create());
        add.addThemeVariants(ButtonVariant.LUMO_PRIMARY);

        GridHeader header = new GridHeader("Team members", HeadingLevel.H3);
        header.setDefaultActions(export, add);
        header.setFlexWrap(Layout.FlexWrap.WRAP);
        header.setRowGap(Layout.Gap.SMALL);

        this.search.setAriaLabel("Search members");
        this.search.setClearButtonVisible(true);
        this.search.setPlaceholder("Search");
        this.search.setPrefixComponent(MaterialSymbol.SEARCH.create());
        this.search.setValueChangeMode(ValueChangeMode.EAGER);
        this.search.addValueChangeListener(e -> dataView.refreshAll());
        this.role.addValueChangeListener(e -> dataView.refreshAll());
        this.status.addValueChangeListener(e -> dataView.refreshAll());

        Button exportSelected = new Button("Export", MaterialSymbol.DOWNLOAD.create());
        exportSelected.addThemeVariants(ButtonVariant.LUMO_TERTIARY);

        Button removeSelected = new Button("Remove", MaterialSymbol.DELETE.create(), e -> {
            dataView.removeItems(grid.getSelectedItems());
            grid.deselectAll();
        });
        removeSelected.addThemeVariants(ButtonVariant.LUMO_ERROR, ButtonVariant.LUMO_TERTIARY);

        GridToolbar toolbar = new GridToolbar(grid, this.search, this.role, this.status,
                createColumnToggle(optionalColumns));
        toolbar.setSelectionActions(exportSelected, removeSelected);

        Layout layout = new Layout(header, toolbar, grid);
        layout.addClassNames(Background.BASE);
        layout.setFlexDirection(Layout.FlexDirection.COLUMN);
        return layout;
    }

    private Select<String> createFilter(String label, String emptySelectionCaption, String... items) {
        Select<String> filter = new Select<>();
        filter.setAriaLabel(label);
        filter.setEmptySelectionAllowed(true);
        filter.setEmptySelectionCaption(emptySelectionCaption);
        filter.setItems(items);
        filter.setWidth(10, Unit.REM);
        return filter;
    }

    private boolean matchesFilters(Member member) {
        String term = this.search.getValue().trim().toLowerCase();
        return (member.name().toLowerCase().contains(term) || member.email().toLowerCase().contains(term))
                && (this.role.isEmpty() || this.role.getValue().equals(member.role()))
                && (this.status.isEmpty() || this.status.getValue().equals(member.status()));
    }

    private Button createColumnToggle(List<Grid.Column<Member>> columns) {
        Button button = createMenuButton(MaterialSymbol.VIEW_COLUMN, "Columns");
        button.addClassNames(Margin.Start.AUTO);
        button.setTooltipText("Columns");

        ContextMenu menu = createMenu(button);
        for (Grid.Column<Member> column : columns) {
            MenuItem item = menu.addItem(column.getHeaderText(), e -> column.setVisible(e.getSource().isChecked()));
            item.setCheckable(true);
            item.setChecked(true);
            item.setKeepOpen(true);
        }
        return button;
    }

    private Component createMember(Member member) {
        Avatar avatar = new Avatar(member.name());
        avatar.addThemeVariants(AvatarVariant.LUMO_SMALL);
        avatar.getElement().setAttribute("aria-hidden", "true");
        avatar.getElement().setAttribute("tabindex", "-1");

        Layout text = new Layout(
                new Span(member.name(), FontWeight.MEDIUM),
                new Span(member.email(), FontSize.SMALL, TextColor.SECONDARY)
        );
        text.addClassNames(LineHeight.XSMALL);
        text.setFlexDirection(Layout.FlexDirection.COLUMN);

        Layout layout = new Layout(avatar, text);
        layout.setAlignItems(Layout.AlignItems.CENTER);
        layout.setGap(Layout.Gap.SMALL);
        return layout;
    }

    private Badge createStatus(Member member) {
        return switch (member.status()) {
            case "Active" -> createBadge(member.status(), MaterialSymbol.CHECK, BadgeVariant.SUCCESS);
            case "Suspended" -> createBadge(member.status(), MaterialSymbol.BLOCK, BadgeVariant.ERROR);
            default -> createBadge(member.status(), MaterialSymbol.SCHEDULE, BadgeVariant.CONTRAST);
        };
    }

    private Badge createBadge(String text, MaterialSymbol symbol, BadgeVariant variant) {
        Badge badge = new Badge(text, symbol.create());
        badge.addThemeVariants(variant);
        return badge;
    }

    private Button createRowMenu(Member member) {
        Button button = createMenuButton(MaterialSymbol.MORE_HORIZ, "Actions for " + member.name());
        button.addThemeVariants(ButtonVariant.LUMO_TERTIARY_INLINE);

        // A context menu, as a menu bar reserves room for its overflow button and collapses in a narrow column
        ContextMenu menu = createMenu(button);
        addMenuItem(menu, "Edit", MaterialSymbol.EDIT);
        addMenuItem(menu, "Send message", MaterialSymbol.MAIL);
        menu.addSeparator();
        addMenuItem(menu, "Remove", MaterialSymbol.DELETE);

        return button;
    }

    private Button createMenuButton(MaterialSymbol symbol, String label) {
        Button button = new Button(symbol.create());
        button.addThemeVariants(ButtonVariant.LUMO_ICON);
        button.getElement().setAttribute("aria-haspopup", "menu");
        button.setAriaLabel(label);
        return button;
    }

    /**
     * Creates a menu that opens below the given button when it is clicked.
     */
    private ContextMenu createMenu(Button button) {
        ContextMenu menu = new ContextMenu(button);
        menu.setOpenOnClick(true);
        menu.setPosition(ContextMenuPosition.BOTTOM_END);
        return menu;
    }

    private void addMenuItem(ContextMenu menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY));
        item.addThemeNames(ItemTheme.NO_CHECKMARK);
    }
}
