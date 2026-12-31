package com.example.views.ai;

import com.example.components.ai.AIInput;
import com.example.views.MainLayout;
import com.vaadin.flow.component.html.Main;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

@PageTitle("AI Chat")
@Route(value = "input", layout = MainLayout.class)
public class InputView extends Main {

    public InputView() {
        addClassNames(Padding.LARGE);
        add(new AIInput());
    }

}
