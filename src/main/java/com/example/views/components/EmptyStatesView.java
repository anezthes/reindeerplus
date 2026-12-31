package com.example.views.components;

import com.example.components.EmptyState;
import com.example.components.MaterialSymbol;
import com.example.views.MainLayout;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;


@PageTitle("Empty states")
@Route(value = "empty-states", layout = MainLayout.class)
public class EmptyStatesView extends ComponentView {

    public EmptyStatesView() {
        EmptyState emptyState = new EmptyState("Empty in events", "Create an event and it will show up here", "New event");
        emptyState.setIcon(MaterialSymbol.CALENDAR_ADD_ON.create());
        add(emptyState);
    }

}
