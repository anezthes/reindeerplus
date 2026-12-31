package com.example.components.nav;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.UI;
import com.vaadin.flow.component.sidenav.SideNavItem;
import com.vaadin.flow.dom.Element;

import java.util.Optional;

/**
 * A navigation item for TopNav that expands sub-items on hover.
 */
public class TopNavItem extends SideNavItem {

    /**
     * Creates a top navigation item with the specified label.
     */
    public TopNavItem(String label) {
        super(label);
        initMouseEventListeners();
    }

    /**
     * Creates a top navigation item with label and path.
     */
    public TopNavItem(String label, String path) {
        this(label);
        setPath(path);
    }

    /**
     * Creates a top navigation item with label and view class.
     */
    public TopNavItem(String label, Class<? extends Component> view) {
        this(label);
        setPath(view);
    }

    /**
     * Creates a top navigation item with label, path, and prefix component.
     */
    public TopNavItem(String label, String path, Component prefixComponent) {
        this(label);
        setPath(path);
        setPrefixComponent(prefixComponent);
    }

    /**
     * Creates a top navigation item with label, view class, and prefix component.
     */
    public TopNavItem(String label, Class<? extends Component> view,
                      Component prefixComponent) {
        super(label, view, prefixComponent);
        initMouseEventListeners();
    }

    private void initMouseEventListeners() {
        Element element = getElement();
        element.addEventListener("mouseover", e -> {
            setExpanded(true);
            getTopNav().ifPresent(topNav -> {
                Element topNavElement = topNav.getElement();
                UI.getCurrent().getPage().executeJs(
                        "const rect = $0.getBoundingClientRect();" +
                                "$0.style.top = rect.top + 'px';" +
                                "$0.style.left = rect.left + 'px';" +
                                "$0.showPopover();",
                        topNavElement
                );
            });
        });
        element.addEventListener("mouseout", e -> {
            setExpanded(false);
            getTopNav().ifPresent(topNav ->
                    UI.getCurrent().getPage().executeJs(
                            "$0.hidePopover();" +
                                    "$0.style.top = '';" +
                                    "$0.style.left = '';",
                            topNav.getElement()
                    )
            );
        });
    }

    private Optional<TopNav> getTopNav() {
        return getParent()
                .filter(TopNav.class::isInstance)
                .map(TopNav.class::cast)
                .filter(topNav -> topNav.getItems().contains(this));
    }

}
