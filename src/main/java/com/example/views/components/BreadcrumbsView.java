package com.example.views.components;

import com.example.views.HomeView;
import com.example.views.MainLayout;
import com.vaadin.flow.component.breadcrumbs.Breadcrumbs;
import com.vaadin.flow.component.breadcrumbs.BreadcrumbsItem;
import com.vaadin.flow.component.breadcrumbs.BreadcrumbsVariant;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

@PageTitle("Breadcrumbs")
@Route(value = "breadcrumbs", layout = MainLayout.class)
public class BreadcrumbsView extends ComponentView {

    public BreadcrumbsView() {
        addClassNames(Padding.Top.LARGE);

        add(createBreadcrumbs());

        addH2("Theme: slash");
        Breadcrumbs slash = createBreadcrumbs();
        slash.addThemeVariants(BreadcrumbsVariant.SLASH);
        add(slash);

        addH2("Theme: primary");
        Breadcrumbs primary = createBreadcrumbs();
        primary.addThemeVariants(BreadcrumbsVariant.LUMO_PRIMARY);
        add(primary);
    }

    private Breadcrumbs createBreadcrumbs() {
        Breadcrumbs breadcrumbs = new Breadcrumbs(Breadcrumbs.Mode.MANUAL);
        breadcrumbs.setAriaLabel("Breadcrumbs");
        breadcrumbs.add(
                new BreadcrumbsItem("Home", HomeView.class),
                new BreadcrumbsItem("Components", HomeView.class),
                new BreadcrumbsItem("Breadcrumbs")
        );
        return breadcrumbs;
    }

}
