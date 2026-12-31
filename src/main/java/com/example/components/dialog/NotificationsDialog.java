package com.example.components.dialog;

import com.example.components.list.List;
import com.example.components.list.MessageLinkListItem;
import com.example.views.HomeView;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.popover.Popover;
import com.vaadin.flow.component.popover.PopoverVariant;

import java.time.LocalDateTime;

public class NotificationsDialog extends Popover {

    public NotificationsDialog() {
        addThemeVariants(PopoverVariant.ARROW, PopoverVariant.LUMO_NO_PADDING);
        setAriaLabel("Notifications");

        // Links
        List list = new List(
                new MessageLinkListItem("Sam Rivers", "tagged you in Project Horizon",
                        LocalDateTime.now().minusHours(2), HomeView.class),
                new MessageLinkListItem("Marcus Peters", "commented on Eclipse Estimates Q1",
                        LocalDateTime.now().minusHours(4), HomeView.class)
        );
        list.setMaxWidth(25, Unit.REM);
        add(list);
    }

}
