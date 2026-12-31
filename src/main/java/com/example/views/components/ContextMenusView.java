package com.example.views.components;

import com.example.components.Item;
import com.example.components.MaterialSymbol;
import com.example.components.Preview;
import com.example.components.Span;
import com.example.theme.ItemTheme;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

@PageTitle("Context menus")
@Route(value = "context-menus", layout = MainLayout.class)
public class ContextMenusView extends ComponentView {

    public ContextMenusView() {
        addH2("Icons and shortcuts");

        Preview target = new Preview(new Span("Right-click or long-press this area", TextColor.SECONDARY));
        add(target);

        ContextMenu contextMenu = new ContextMenu(target);
        addItem(contextMenu, "Copy", MaterialSymbol.CONTENT_COPY, "⌘C");
        addItem(contextMenu, "Cut", MaterialSymbol.CONTENT_CUT, "⌘X");
        addItem(contextMenu, "Paste", MaterialSymbol.CONTENT_PASTE, "⌘V");
        contextMenu.addSeparator();
        addItem(contextMenu, "Delete", MaterialSymbol.DELETE, "⌫").addClassNames(TextColor.ERROR);
    }

    private MenuItem addItem(ContextMenu contextMenu, String text, MaterialSymbol symbol, String shortcut) {
        Item content = new Item(text, symbol, IconSize.SMALL);
        content.add(new Span(shortcut, FontSize.SMALL, Margin.Start.AUTO, TextColor.SECONDARY));
        content.setMinWidth(10, Unit.REM);

        MenuItem item = contextMenu.addItem(content);
        item.addThemeNames(ItemTheme.NO_CHECKMARK);
        return item;
    }
}
