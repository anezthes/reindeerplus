package com.example.components.list;

import com.example.util.Utility;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.router.RouterLink;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

public class RouterLinkListItem extends ListItem {

    protected RouterLink link;

    public RouterLinkListItem() {
        // Remove the class names added by ListItem
        getClassNames().clear();

        // Move the content and class names to the link
        this.link = new RouterLink();
        this.link.add(this.prefix, this.column, this.suffix);
        this.link.addClassNames(AlignItems.CENTER, Background.BASE, Utility.Background.Hover.CONTRAST_5, Display.FLEX,
                Gap.MEDIUM, Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL, Position.RELATIVE, TextColor.BODY,
                Utility.TextDecoration.Hover.NONE);
        add(this.link);
    }

    public void setRoute(Class<? extends Component> navigationTarget) {
        this.link.setRoute(navigationTarget);
    }

}
