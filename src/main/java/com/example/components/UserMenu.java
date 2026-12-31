package com.example.components;

import com.example.theme.ItemTheme;
import com.example.views.templates.ProfileView;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.UI;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.avatar.AvatarVariant;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.ContextMenuPosition;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.component.contextmenu.SubMenu;
import com.vaadin.flow.component.page.ColorScheme;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

import java.util.ArrayList;
import java.util.List;

/**
 * The signed-in user as a button, which opens a menu with the account links and the appearance settings.
 * Meant for the bottom of the drawer.
 */
public class UserMenu extends Button {

    private static final String COMPACT = "compact";

    private boolean compact;

    public UserMenu(String name, String email) {
        addClassNames(Height.XLARGE, JustifyContent.START, Margin.Vertical.NONE);
        addThemeVariants(ButtonVariant.LUMO_TERTIARY);
        getElement().appendChild(createUser(name, email).getElement());
        getElement().setAttribute("aria-expanded", "false");
        getElement().setAttribute("aria-haspopup", "menu");
        setWidthFull();

        ContextMenu menu = new ContextMenu(this);
        menu.setOpenOnClick(true);
        menu.setPosition(ContextMenuPosition.TOP_START);
        menu.addOpenedChangeListener(e -> getElement().setAttribute("aria-expanded", String.valueOf(e.isOpened())));

        addItem(menu, "Account", MaterialSymbol.ACCOUNT_CIRCLE)
                .addClickListener(e -> UI.getCurrent().navigate(ProfileView.class));
        addItem(menu, "Billing", MaterialSymbol.CREDIT_CARD);
        addItem(menu, "Notifications", MaterialSymbol.NOTIFICATIONS);
        menu.addSeparator();
        addColorSchemeItems(addItem(menu, "Theme", MaterialSymbol.PALETTE).getSubMenu());
        addDensityItems(addItem(menu, "Density", MaterialSymbol.DENSITY_MEDIUM).getSubMenu());
        menu.addSeparator();
        addItem(menu, "Sign out", MaterialSymbol.LOGOUT);
    }

    private Component createUser(String name, String email) {
        Avatar avatar = new Avatar(name);
        avatar.addThemeVariants(AvatarVariant.LUMO_SMALL);
        avatar.getElement().setAttribute("aria-hidden", "true");
        avatar.getElement().setAttribute("tabindex", "-1");

        Layout text = new Layout(
                new Span(name, FontWeight.MEDIUM, TextColor.BODY),
                new Span(email, FontSize.SMALL, FontWeight.NORMAL, TextColor.SECONDARY)
        );
        text.addClassNames(LineHeight.XSMALL);
        text.setAlignItems(Layout.AlignItems.START);
        text.setFlexDirection(Layout.FlexDirection.COLUMN);

        Layout user = new Layout(avatar, text);
        user.setAlignItems(Layout.AlignItems.CENTER);
        user.setGap(Layout.Gap.SMALL);
        return user;
    }

    private void addColorSchemeItems(SubMenu menu) {
        List<MenuItem> items = new ArrayList<>();
        addColorSchemeItem(menu, items, "System", MaterialSymbol.COMPUTER, ColorScheme.Value.LIGHT_DARK);
        addColorSchemeItem(menu, items, "Light", MaterialSymbol.LIGHT_MODE, ColorScheme.Value.LIGHT);
        addColorSchemeItem(menu, items, "Dark", MaterialSymbol.DARK_MODE, ColorScheme.Value.DARK);

        // Follow the operating system until the user picks a color scheme
        setColorScheme(ColorScheme.Value.LIGHT_DARK);
        select(items, items.getFirst());
    }

    private void addColorSchemeItem(SubMenu menu, List<MenuItem> items, String text, MaterialSymbol symbol,
                                    ColorScheme.Value colorScheme) {
        MenuItem item = addCheckableItem(menu, text, symbol);
        item.addClickListener(e -> {
            setColorScheme(colorScheme);
            select(items, item);
        });
        items.add(item);
    }

    private void setColorScheme(ColorScheme.Value colorScheme) {
        UI.getCurrent().getPage().setColorScheme(colorScheme);
        // Setting the color scheme replaces the root element's theme attribute, the compact theme included
        applyDensity();
    }

    private void addDensityItems(SubMenu menu) {
        List<MenuItem> items = new ArrayList<>();
        addDensityItem(menu, items, "Default", MaterialSymbol.DENSITY_MEDIUM, false);
        addDensityItem(menu, items, "Compact", MaterialSymbol.DENSITY_SMALL, true);
        select(items, items.getFirst());
    }

    private void addDensityItem(SubMenu menu, List<MenuItem> items, String text, MaterialSymbol symbol,
                                boolean compact) {
        MenuItem item = addCheckableItem(menu, text, symbol);
        item.addClickListener(e -> {
            setCompact(compact);
            select(items, item);
        });
        items.add(item);
    }

    private void setCompact(boolean compact) {
        this.compact = compact;
        applyDensity();
    }

    /**
     * Toggles the compact theme on the root element, where Lumo's sizes are defined.
     */
    private void applyDensity() {
        getElement().executeJs("""
                const root = document.documentElement;
                const themes = new Set((root.getAttribute('theme') ?? '').split(' ').filter(Boolean));
                $1 ? themes.add($0) : themes.delete($0);
                root.setAttribute('theme', [...themes].join(' '));
                """, COMPACT, this.compact);
    }

    /**
     * Checks the given item and unchecks the rest, as menu items have no radio group of their own.
     */
    private void select(List<MenuItem> items, MenuItem selected) {
        items.forEach(item -> item.setChecked(item == selected));
    }

    private MenuItem addCheckableItem(SubMenu menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(createItem(text, symbol));
        item.setCheckable(true);
        return item;
    }

    private MenuItem addItem(ContextMenu menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(createItem(text, symbol));
        item.addThemeNames(ItemTheme.NO_CHECKMARK);
        return item;
    }

    private Item createItem(String text, MaterialSymbol symbol) {
        return new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY);
    }

}
