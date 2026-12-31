package com.example.components.dialog;

import com.example.components.Item;
import com.example.components.MaterialSymbol;
import com.example.theme.MenuBarItemTheme;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.component.contextmenu.SubMenu;
import com.vaadin.flow.component.menubar.MenuBar;
import com.vaadin.flow.component.menubar.MenuBarVariant;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;


public class UserMenuBar extends MenuBar {

    public UserMenuBar(String name) {
        addClassNames(Margin.Horizontal.SMALL);
        addThemeVariants(MenuBarVariant.LUMO_TERTIARY_INLINE);

        Avatar avatar = new Avatar(name);
        avatar.getElement().setAttribute("tabindex", "-1");

        MenuItem item = addItem(avatar);
        item.addClassNames(BorderRadius.FULL);

        SubMenu menu = item.getSubMenu();
        createMenuItem(menu, "Profile", MaterialSymbol.ACCOUNT_CIRCLE);
        createMenuItem(menu, "Settings", MaterialSymbol.SETTINGS);
        menu.addSeparator();

        MenuItem theme = createMenuItem(menu, "Theme", MaterialSymbol.CONTRAST);
        SubMenu themeMenu = theme.getSubMenu();
        for (Theme value : Theme.values()) {
            createCheckableMenuItem(themeMenu, value.getDisplayName(), value.getIcon());
        }

        menu.addSeparator();
        createMenuItem(menu, "Sign out", MaterialSymbol.LOGOUT);
    }

    private MenuItem createCheckableMenuItem(SubMenu menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY));
        item.setCheckable(true);
        return item;
    }

    private MenuItem createMenuItem(SubMenu menu, String text, MaterialSymbol symbol) {
        MenuItem item = menu.addItem(new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY));
        item.addThemeNames(MenuBarItemTheme.NO_CHECKMARK);
        return item;
    }

    private MenuItem createMenuItem(SubMenu menu, String text, String value, MaterialSymbol symbol) {
        Item item = new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY);
        item.add(new Text(value));
        MenuItem menuItem = menu.addItem(new Item(text, symbol, IconSize.SMALL, TextColor.SECONDARY));
        menuItem.addThemeNames(MenuBarItemTheme.NO_CHECKMARK);
        return menuItem;
    }

    public enum Theme {
        SYSTEM("System", MaterialSymbol.CONTRAST),
        LIGHT("Light", MaterialSymbol.LIGHT_MODE),
        DARK("Dark", MaterialSymbol.DARK_MODE);

        private final String displayName;
        private final MaterialSymbol icon;

        Theme(String displayName, MaterialSymbol icon) {
            this.displayName = displayName;
            this.icon = icon;
        }

        public String getDisplayName() {
            return displayName;
        }

        public MaterialSymbol getIcon() {
            return icon;
        }
    }
}
