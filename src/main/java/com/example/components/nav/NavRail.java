package com.example.components.nav;

import com.example.theme.SideNavTheme;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.sidenav.SideNav;

/**
 * A vertical navigation rail component that provides compact navigation with icon-based items.
 */
public class NavRail extends SideNav implements HasTheme {

    private boolean showSubItemsOnFocus;

    /**
     * Creates a navigation rail without a label.
     */
    public NavRail() {
        super();
        initStyles();
        setShowSubItemsOnFocus(true);
    }

    /**
     * Creates a navigation rail with the specified label.
     */
    public NavRail(String label) {
        this();
        setLabel(label);
    }

    private void initStyles() {
        addThemeName(SideNavTheme.RAIL);
    }

    /**
     * Adds navigation rail items to the component.
     */
    public void addItem(NavRailItem... items) {
        super.addItem(items);
        for (NavRailItem item : items) {
            item.setShowSubItemsOnFocus(this.showSubItemsOnFocus);
        }
    }

    /**
     * Sets whether to show navigation sub-items when their parent item gains focus.
     */
    public void setShowSubItemsOnFocus(boolean showSubItemsOnFocus) {
        this.showSubItemsOnFocus = showSubItemsOnFocus;
    }
}
