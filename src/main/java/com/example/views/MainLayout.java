package com.example.views;

import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.UserMenu;
import com.example.components.dialog.MessagesDialog;
import com.example.components.dialog.NotificationsDialog;
import com.example.views.ai.InputView;
import com.example.views.components.*;
import com.example.views.templates.*;
import com.example.views.templates.wizard.Step1View;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.applayout.AppLayout;
import com.vaadin.flow.component.applayout.DrawerToggle;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Footer;
import com.vaadin.flow.component.html.H1;
import com.vaadin.flow.component.html.Header;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.component.orderedlayout.Scroller;
import com.vaadin.flow.component.orderedlayout.ScrollerVariant;
import com.vaadin.flow.component.sidenav.SideNav;
import com.vaadin.flow.component.sidenav.SideNavItem;
import com.vaadin.flow.router.AfterNavigationEvent;
import com.vaadin.flow.router.AfterNavigationObserver;
import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.flow.server.menu.MenuConfiguration;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * The main view is a top-level placeholder for other views.
 */
@com.vaadin.flow.router.Layout
@AnonymousAllowed
public class MainLayout extends AppLayout implements AfterNavigationObserver {

    private H1 viewTitle;

    public MainLayout() {
        setPrimarySection(Section.DRAWER);
        addDrawerContent();
        addHeaderContent();
    }

    private void addHeaderContent() {
        DrawerToggle toggle = new DrawerToggle();
        toggle.setAriaLabel("Menu toggle");

        viewTitle = new H1();
        viewTitle.addClassNames(FontSize.LARGE);

        Badge messageBadge = new Badge();
        messageBadge.addClassNames(Position.ABSOLUTE, Position.End.XSMALL, Position.Top.XSMALL);
        messageBadge.addThemeVariants(BadgeVariant.DOT, BadgeVariant.SUCCESS);

        Button messageButton = new Button(MaterialSymbol.MESSAGE.create());
        messageButton.addClassNames(Margin.Start.AUTO);
        messageButton.addThemeVariants(ButtonVariant.LUMO_TERTIARY);
        messageButton.setAriaLabel("View messages (4)");
        messageButton.setSuffixComponent(messageBadge);
        messageButton.setTooltipText("View messages (4)");

        MessagesDialog messagesDialog = new MessagesDialog();
        messagesDialog.setTarget(messageButton);

        Badge notificationsBadge = new Badge();
        notificationsBadge.addClassNames(Position.ABSOLUTE, Position.End.XSMALL, Position.Top.XSMALL);
        notificationsBadge.addThemeVariants(BadgeVariant.DOT, BadgeVariant.ERROR);

        Button notificationsButton = new Button(MaterialSymbol.NOTIFICATIONS.create());
        notificationsButton.addClassNames(Margin.End.SMALL, Margin.Start.XSMALL);
        notificationsButton.addThemeVariants(ButtonVariant.LUMO_TERTIARY);
        notificationsButton.setAriaLabel("View notifications (2)");
        notificationsButton.setSuffixComponent(notificationsBadge);
        notificationsButton.setTooltipText("View notifications (2)");

        NotificationsDialog notificationsDialog = new NotificationsDialog();
        notificationsDialog.setTarget(notificationsButton);

        addToNavbar(true, toggle, viewTitle, messageButton, messagesDialog, notificationsButton,
                notificationsDialog);
    }

    private void addDrawerContent() {
        Span appName = new Span("Reindeer+");
        appName.addClassNames(FontSize.LARGE, FontWeight.SEMIBOLD);

        Header header = new Header(appName);
        header.addClassNames(AlignItems.CENTER, Display.FLEX, Height.XLARGE, Padding.Horizontal.MEDIUM);

        Layout nav = new Layout(
                createComponentNavigation(),
                createAIPatterns(),
                createTemplatesNavigation()
        );
        nav.addClassNames(Padding.Bottom.SMALL, Padding.Horizontal.SMALL);
        nav.setFlexDirection(Layout.FlexDirection.COLUMN);
        nav.setGap(Layout.Gap.MEDIUM);

        Scroller scroller = new Scroller(nav);
        scroller.addThemeVariants(ScrollerVariant.LUMO_OVERFLOW_INDICATORS);

        Footer footer = new Footer(new UserMenu("John Smith", "john.smith@email.com"));
        footer.addClassNames(Padding.SMALL);

        addToDrawer(header, scroller, footer);
    }

    private SideNav createComponentNavigation() {
        SideNav nav = new SideNav("Components");
        nav.addItem(new SideNavItem("App bars", AppBarsView.class, MaterialSymbol.TOOLBAR.create()));
        nav.addItem(new SideNavItem("Avatars", AvatarsView.class, MaterialSymbol.ACCOUNT_CIRCLE.create()));
        nav.addItem(new SideNavItem("Checkboxes", CheckboxesView.class, MaterialSymbol.CHECK_BOX.create()));
        nav.addItem(new SideNavItem("Combo boxes", ComboBoxesView.class, MaterialSymbol.ARROW_DROP_DOWN_CIRCLE.create()));
        nav.addItem(new SideNavItem("Command palettes", CommandPalettesView.class, MaterialSymbol.TERMINAL.create()));
        nav.addItem(new SideNavItem("Context menus", ContextMenusView.class, MaterialSymbol.MENU_OPEN.create()));
        nav.addItem(new SideNavItem("Dialogs", DialogsView.class, MaterialSymbol.WEB_ASSET.create()));
        nav.addItem(new SideNavItem("Empty states", EmptyStatesView.class, MaterialSymbol.DOCUMENT_SEARCH.create()));
        nav.addItem(new SideNavItem("Grids", GridsView.class, MaterialSymbol.TABLE.create()));
        nav.addItem(new SideNavItem("Headers", HeadersView.class, MaterialSymbol.TITLE.create()));
        nav.addItem(new SideNavItem("Highlights", HighlightsView.class, MaterialSymbol.TRENDING_UP.create()));
        nav.addItem(new SideNavItem("Input groups", InputGroupsView.class, MaterialSymbol.INPUT.create()));
        nav.addItem(new SideNavItem("Key-value pairs", KeyValuePairsView.class, MaterialSymbol.KEY.create()));
        nav.addItem(new SideNavItem("Lists", ListsView.class, MaterialSymbol.LIST.create()));
        nav.addItem(new SideNavItem("Menu bars", MenuBarsView.class, MaterialSymbol.MORE_VERT.create()));
        nav.addItem(new SideNavItem("Navigation rail", NavRailView.class, MaterialSymbol.DOCK_TO_RIGHT.create()));
        nav.addItem(new SideNavItem("Notifications", NotificationsView.class, MaterialSymbol.NOTIFICATIONS.create()));
        nav.addItem(new SideNavItem("Radio buttons", RadioButtonsView.class, MaterialSymbol.RADIO_BUTTON_CHECKED.create()));
        nav.addItem(new SideNavItem("Search dialogs", SearchDialogsView.class, MaterialSymbol.SEARCH.create()));
        nav.addItem(new SideNavItem("Sidebar", SidebarsView.class, MaterialSymbol.VIEW_SIDEBAR.create()));
        nav.addItem(new SideNavItem("Spinners", SpinnersView.class, MaterialSymbol.PROGRESS_ACTIVITY.create()));
        nav.addItem(new SideNavItem("Statuses", StatusesView.class, MaterialSymbol.INFO.create()));
        nav.addItem(new SideNavItem("Steppers", SteppersView.class, MaterialSymbol.STEPPERS.create()));
        nav.addItem(new SideNavItem("Tabs", TabsView.class, MaterialSymbol.TAB.create()));
        nav.addItem(new SideNavItem("Top nav", TopNavView.class, MaterialSymbol.TABS.create()));
        return nav;
    }

    private SideNav createAIPatterns() {
        SideNav nav = new SideNav("AI Patterns");
        nav.addItem(new SideNavItem("Input", InputView.class, MaterialSymbol.PROMPT_SUGGESTION.create()));
        return nav;
    }

    private SideNav createTemplatesNavigation() {
        SideNav nav = new SideNav("Templates");
        nav.addItem(new SideNavItem("Checkout", CheckoutView.class, MaterialSymbol.CREDIT_CARD.create()));
        nav.addItem(new SideNavItem("Customers", CustomersView.class, MaterialSymbol.FAVORITE.create()));
        nav.addItem(new SideNavItem("Dashboard º1", DashboardView1.class, MaterialSymbol.DASHBOARD.create()));
        nav.addItem(new SideNavItem("Dashboard º2", DashboardView2.class, MaterialSymbol.DASHBOARD_2.create()));
        nav.addItem(new SideNavItem("Files", FilesView.class, MaterialSymbol.DOCS.create()));
        nav.addItem(new SideNavItem("Hotels", HotelsView.class, MaterialSymbol.HOTEL.create()));
        nav.addItem(new SideNavItem("Product details", ProductDetailsView.class, MaterialSymbol.INFO.create()));
        nav.addItem(new SideNavItem("Product list", ProductListView.class, MaterialSymbol.CALENDAR_VIEW_MONTH.create()));
        nav.addItem(new SideNavItem("Profile", ProfileView.class, MaterialSymbol.ACCOUNT_CIRCLE.create()));
        nav.addItem(new SideNavItem("Shopping cart", ShoppingCartView.class, MaterialSymbol.SHOPPING_CART.create()));
        nav.addItem(new SideNavItem("Validation form", ValidationView.class, MaterialSymbol.CHECKLIST.create()));
        nav.addItem(new SideNavItem("Wizard (WIP)", Step1View.class, MaterialSymbol.STEPPERS.create()));
        return nav;
    }

    @Override
    public void afterNavigation(AfterNavigationEvent event) {
        viewTitle.setText(getCurrentPageTitle());
    }

    private String getCurrentPageTitle() {
        return MenuConfiguration.getPageHeader(getContent()).orElse("");
    }
}
