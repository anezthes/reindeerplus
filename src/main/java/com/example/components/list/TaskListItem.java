package com.example.components.list;

import com.example.components.Layout;
import com.example.components.Span;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;

public class TaskListItem extends ThreeLineListItem {

    public TaskListItem(String name, String status, String content, String date) {
        setGap(Layout.Gap.SMALL);

        Badge badge = new Badge(status);
        badge.addThemeVariants(BadgeVariant.SMALL);

        setPrimary(new Span(name, FontWeight.SEMIBOLD), badge);
        setSecondary(date);
        setContent(content);
        setLineClamp(Layout.LineClamp.LINE_CLAMP_2);
    }

}
