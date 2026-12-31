package com.example.components.nav;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.component.sidenav.SideNavItem;
import com.vaadin.flow.dom.DomListenerRegistration;
import com.vaadin.flow.dom.Element;
import com.vaadin.flow.theme.lumo.LumoUtility.Accessibility;

/**
 * A navigation item for NavRail that provides compact, icon-focused navigation with accessible labels.
 */
public class NavRailItem extends SideNavItem {

    private Span label;
    private DomListenerRegistration focus;
    private DomListenerRegistration blur;

    /**
     * Creates a navigation rail item with the specified label.
     */
    public NavRailItem(String label) {
        super(null);
        initMouseEventListeners();
        setLabel(label);
    }

    /**
     * Creates a navigation rail item with label and path.
     */
    public NavRailItem(String label, String path) {
        this(label);
        setPath(path);
    }

    /**
     * Creates a navigation rail item with label and view class.
     */
    public NavRailItem(String label, Class<? extends Component> view) {
        this(label);
        setPath(view);
    }

    /**
     * Creates a navigation rail item with label, path, and prefix component.
     */
    public NavRailItem(String label, String path, Component prefixComponent) {
        this(label);
        setPath(path);
        setPrefixComponent(prefixComponent);
    }

    /**
     * Creates a navigation rail item with label, view class, and prefix component.
     */
    public NavRailItem(String label, Class<? extends Component> view,
                       Component prefixComponent) {
        this(label);
        setPath(view);
        setPrefixComponent(prefixComponent);
    }

    /**
     * Adds sub-items to this navigation rail item.
     */
    public void addItem(NavRailItem... items) {
        super.addItem(items);
        for (NavRailItem item : items) {
            item.label.removeClassName(Accessibility.SCREEN_READER_ONLY);
        }
    }

    /**
     * Sets the label text for this navigation rail item.
     */
    @Override
    public void setLabel(String label) {
        super.setLabel(null);
        if (this.label == null) {
            this.label = new Span(label);
            this.label.addClassNames(Accessibility.SCREEN_READER_ONLY);
            getElement().appendChild(this.label.getElement());
        } else {
            this.label.setText(label);
        }
    }

    private void initMouseEventListeners() {
        Element element = getElement();
        element.addEventListener("mouseover", e -> setExpanded(true));
        element.addEventListener("mouseout", e -> setExpanded(false));
    }

    /**
     * Sets whether to show sub-items when this item gains focus.
     */
    public void setShowSubItemsOnFocus(boolean showSubItemsOnFocus) {
        if (showSubItemsOnFocus) {
            Element element = getElement();
            this.focus = element.addEventListener("focus", e -> setExpanded(true));
            this.blur = element.addEventListener("focusout", e ->
                    element.executeJs("return this.contains(this.getRootNode().activeElement)")
                            .then(result -> {
                                if (!result.asBoolean()) setExpanded(false);
                            })
            );
        } else {
            if (this.focus != null) this.focus.remove();
            if (this.blur != null) this.blur.remove();
        }
    }

}
