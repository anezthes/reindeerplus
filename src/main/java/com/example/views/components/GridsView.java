package com.example.views.components;

import com.example.components.GridHeader;
import com.example.components.Item;
import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.Span;
import com.example.theme.ItemTheme;
import com.example.theme.MenuBarTheme;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.ContextMenuPosition;
import com.vaadin.flow.component.contextmenu.HasMenuItems;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.component.contextmenu.SubMenu;
import com.vaadin.flow.component.grid.ColumnTextAlign;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.grid.GridVariant;
import com.vaadin.flow.component.grid.dataview.GridListDataView;
import com.vaadin.flow.component.menubar.MenuBar;
import com.vaadin.flow.component.menubar.MenuBarVariant;
import com.vaadin.flow.component.shared.Tooltip;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.data.value.ValueChangeMode;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

import java.text.NumberFormat;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@PageTitle("Grids")
@Route(value = "grids", layout = MainLayout.class)
public class GridsView extends ComponentView {

    String[] names = {
            "Alice Smith", "Bob Johnson", "Charlie Brown", "David Davis", "Eve Lee",
            "Frank Wilson", "Grace Clark", "Hannah Anderson", "Isaac Harris", "Julia Moore",
            "Kevin Taylor", "Linda Jackson", "Michael White", "Nancy Martin", "Oliver Thompson",
            "Peggy Walker", "Quincy Allen", "Rachel Young", "Samuel Wright", "Tina Lewis",
            "Ulysses Hall", "Victoria Hill", "Walter Adams", "Xena Carter", "Yasmine Robinson",
            "Zachary Turner", "Ava Parker", "Emily King", "Henry Hughes", "Sophia Scott",
            "Jackson Bennett", "Sophie Bell", "Noah Green", "Liam Reed", "Aria Carter",
            "Olivia Hall", "Ethan Adams", "Mia Turner", "Liam Brown", "Emma Wilson",
            "Jacob Harris", "Isabella Martin"
    };

    private record Invoice(String status, String account, double amount) {
    }

    private static final List<Invoice> INVOICES = List.of(
            new Invoice("Paid", "billing@northwind.example.com", 1240),
            new Invoice("Paid", "accounts@lumenlabs.example.com", 480),
            new Invoice("Pending", "finance@harborline.example.com", 2310),
            new Invoice("Overdue", "ap@vireo.example.com", 865),
            new Invoice("Paid", "billing@sundial.example.com", 1025)
    );

    public GridsView() {
        addH2("Grid header");
        addPreview(createGridHeaderExample());

        addH2("Toolbar and footer");
        addPreview(createToolbarExample());
    }

    private Component createGridHeaderExample() {
        Grid<Employee> grid = new Grid<>();
        grid.addThemeVariants(GridVariant.LUMO_NO_BORDER);
        grid.setItems(createEmployees());
        grid.setSelectionMode(Grid.SelectionMode.MULTI);
        grid.addColumn(Employee::getFirstName).setHeader("First name");
        grid.addColumn(Employee::getLastName).setHeader("Last name");

        GridHeader header = new GridHeader("Employees (42)", grid);
        header.setDefaultActions(createDefaultMenuBar(grid));
        header.setContextActions(createContextMenuBar());

        Layout layout = new Layout(header, grid);
        layout.addClassNames(Background.BASE);
        layout.setFlexDirection(Layout.FlexDirection.COLUMN);
        return layout;
    }

    private MenuBar createDefaultMenuBar(Grid<Employee> grid) {
        MenuBar menuBar = new MenuBar();
        menuBar.addThemeNames(MenuBarTheme.GAP_MEDIUM, MenuBarTheme.ROUNDED);

        MenuItem add = menuBar.addItem(new Item("New employee", MaterialSymbol.ADD));
        add.addThemeNames(MenuBarVariant.LUMO_PRIMARY.getVariantName());

        MenuItem columns = menuBar.addItem(MaterialSymbol.VIEW_COLUMN.create());
        columns.addThemeNames(MenuBarVariant.LUMO_ICON.getVariantName());
        columns.setAriaLabel("Columns");
        Tooltip.forComponent(columns).setText("Columns");

        List<Grid.Column<Employee>> cols = grid.getColumns();
        for (Grid.Column<Employee> col : cols) {
            MenuItem menuItem = columns.getSubMenu().addItem(col.getHeaderText(), e -> col.setVisible(!col.isVisible()));
            menuItem.setCheckable(true);
            menuItem.setChecked(true);
        }

        MenuItem more = menuBar.addItem(MaterialSymbol.MORE_VERT.create());
        more.addThemeNames(MenuBarVariant.LUMO_ICON.getVariantName());
        more.setAriaLabel("More");

        SubMenu menu = more.getSubMenu();
        createMenuItem(menu, "Search", MaterialSymbol.SEARCH);
        createMenuItem(menu, "Filter", MaterialSymbol.FILTER_LIST);

        return menuBar;
    }

    private MenuBar createContextMenuBar() {
        MenuBar menuBar = new MenuBar();
        menuBar.addThemeNames(MenuBarTheme.GAP_MEDIUM, MenuBarTheme.ROUNDED);

        MenuItem delete = menuBar.addItem(new Item("Delete", MaterialSymbol.DELETE));
        delete.addThemeNames(MenuBarVariant.LUMO_TERTIARY.getVariantName());

        MenuItem more = menuBar.addItem(MaterialSymbol.MORE_VERT.create());
        more.setAriaLabel("More");
        more.addThemeNames(MenuBarVariant.LUMO_ICON.getVariantName(), MenuBarVariant.LUMO_TERTIARY.getVariantName());

        SubMenu menu = more.getSubMenu();
        createMenuItem(menu, "Favourite", MaterialSymbol.FAVORITE);
        createMenuItem(menu, "Label", MaterialSymbol.LABEL);
        createMenuItem(menu, "Print", MaterialSymbol.PRINT);
        createMenuItem(menu, "Export", MaterialSymbol.FILE_EXPORT);

        return menuBar;
    }

    private Component createToolbarExample() {
        Grid<Invoice> grid = new Grid<>();
        grid.addThemeVariants(GridVariant.LUMO_NO_BORDER);
        grid.setAllRowsVisible(true);
        grid.setSelectionMode(Grid.SelectionMode.MULTI);
        grid.addComponentColumn(this::createStatus).setHeader("Status").setAutoWidth(true).setFlexGrow(0);
        grid.addColumn(Invoice::account).setHeader("Account");
        grid.addColumn(invoice -> NumberFormat.getCurrencyInstance(Locale.US).format(invoice.amount()))
                .setHeader("Amount").setTextAlign(ColumnTextAlign.END);
        grid.addComponentColumn(this::createRowMenu).setAutoWidth(true).setFlexGrow(0);

        GridListDataView<Invoice> invoices = grid.setItems(INVOICES);

        TextField filter = new TextField();
        filter.addClassNames(Padding.MEDIUM);
        filter.setAriaLabel("Filter by account");
        filter.setClearButtonVisible(true);
        filter.setPlaceholder("Filter by account…");
        filter.setPrefixComponent(MaterialSymbol.SEARCH.create());
        filter.setValueChangeMode(ValueChangeMode.EAGER);
        filter.addValueChangeListener(e -> {
            String term = e.getValue().trim().toLowerCase();
            invoices.setFilter(invoice -> invoice.account().toLowerCase().contains(term));
        });

        Span selection = new Span("", FontSize.SMALL, Margin.End.AUTO, TextColor.SECONDARY);
        updateSelection(selection, 0);
        grid.addSelectionListener(e -> updateSelection(selection, e.getAllSelectedItems().size()));

        Button previous = new Button("Previous");
        previous.setEnabled(false);

        Button next = new Button("Next");
        next.setEnabled(false);

        Layout footer = new Layout(selection, previous, next);
        footer.addClassNames(Padding.MEDIUM);
        footer.setAlignItems(Layout.AlignItems.CENTER);
        footer.setGap(Layout.Gap.SMALL);

        Layout layout = new Layout(filter, grid, footer);
        layout.addClassNames(Background.BASE);
        layout.setFlexDirection(Layout.FlexDirection.COLUMN);
        return layout;
    }

    private void updateSelection(Span selection, int selected) {
        selection.setText("%d of %d selected".formatted(selected, INVOICES.size()));
    }

    private Badge createStatus(Invoice invoice) {
        return switch (invoice.status()) {
            case "Paid" -> createBadge(invoice.status(), MaterialSymbol.CHECK, BadgeVariant.SUCCESS);
            case "Overdue" -> createBadge(invoice.status(), MaterialSymbol.ERROR, BadgeVariant.ERROR);
            default -> createBadge(invoice.status(), MaterialSymbol.SCHEDULE, BadgeVariant.CONTRAST);
        };
    }

    private Badge createBadge(String text, MaterialSymbol symbol, BadgeVariant variant) {
        Badge badge = new Badge(text, symbol.create());
        badge.addThemeVariants(variant);
        return badge;
    }

    private Button createRowMenu(Invoice invoice) {
        Button button = new Button(MaterialSymbol.MORE_HORIZ.create());
        button.addThemeVariants(ButtonVariant.LUMO_ICON, ButtonVariant.LUMO_TERTIARY_INLINE);
        button.getElement().setAttribute("aria-haspopup", "menu");
        button.setAriaLabel("Actions for " + invoice.account());

        // A context menu, as a menu bar reserves room for its overflow button and collapses in a narrow column
        ContextMenu menu = new ContextMenu(button);
        menu.setOpenOnClick(true);
        menu.setPosition(ContextMenuPosition.BOTTOM_END);
        createMenuItem(menu, "Edit", MaterialSymbol.EDIT);
        createMenuItem(menu, "Copy", MaterialSymbol.CONTENT_COPY);
        menu.addSeparator();
        createMenuItem(menu, "Delete", MaterialSymbol.DELETE);

        return button;
    }

    private void createMenuItem(HasMenuItems menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY), null);
        item.addThemeNames(ItemTheme.NO_CHECKMARK);
    }

    private ArrayList<Employee> createEmployees() {
        ArrayList<Employee> employees = new ArrayList<>();
        for (String name : names) {
            employees.add(new Employee(name.split(" ")[0], name.split(" ")[1]));
        }
        return employees;
    }


    private static class Employee {
        private String firstName;
        private String lastName;

        public Employee(String firstName, String lastName) {
            this.firstName = firstName;
            this.lastName = lastName;
        }

        public String getFirstName() {
            return firstName;
        }

        public void setFirstName(String firstName) {
            this.firstName = firstName;
        }

        public String getLastName() {
            return lastName;
        }

        public void setLastName(String lastName) {
            this.lastName = lastName;
        }
    }
}
