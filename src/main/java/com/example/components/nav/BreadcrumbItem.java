package com.example.components.nav;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.ListItem;
import com.vaadin.flow.router.AfterNavigationEvent;
import com.vaadin.flow.router.AfterNavigationObserver;
import com.vaadin.flow.router.RouterLink;
import com.vaadin.flow.theme.lumo.LumoUtility.Display;

/**
 * A single item in a breadcrumb navigation that automatically highlights the current page.
 */
public class BreadcrumbItem extends ListItem implements AfterNavigationObserver {

    private RouterLink link;

    /**
     * Creates a breadcrumb item with the specified router link.
     */
    public BreadcrumbItem(RouterLink link) {
        initStyles();
        initLink(link);

        add(this.link);
    }

    /**
     * Creates a breadcrumb item with text and navigation target.
     */
    public BreadcrumbItem(String text, Class<? extends Component> navigationTarget) {
        this(new RouterLink(text, navigationTarget));
    }

    private void initStyles() {
        addClassNames(Display.FLEX);
    }

    private void initLink(RouterLink link) {
        this.link = link;
    }

    /**
     * Updates the aria-current attribute based on the current navigation state.
     */
    @Override
    public void afterNavigation(AfterNavigationEvent event) {
        if (this.link.getHref().equals(event.getLocation().getFirstSegment())) {
            this.link.getElement().setAttribute("aria-current", "page");
        } else {
            this.link.getElement().removeAttribute("aria-current");
        }
    }
}
