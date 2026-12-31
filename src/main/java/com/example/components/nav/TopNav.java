package com.example.components.nav;

import com.example.theme.SideNavTheme;
import com.example.util.Utility;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.sidenav.SideNav;
import com.vaadin.flow.theme.lumo.LumoUtility;

/**
 * A horizontal top navigation component.
 */
public class TopNav extends SideNav implements HasTheme {

    /**
     * Creates a top navigation without a label.
     */
    public TopNav() {
        initStyles();
    }

    /**
     * Creates a top navigation with the specified label.
     */
    public TopNav(String label) {
        super(label);
        initStyles();
    }

    private void initStyles() {
        addThemeName(SideNavTheme.TOP);

        addClassNames(LumoUtility.Border.NONE, LumoUtility.Margin.NONE, Utility.OVERFLOW_VISIBLE, LumoUtility.Padding.NONE, LumoUtility.Position.RELATIVE);
        getElement().setAttribute("popover", "manual");
    }

}
