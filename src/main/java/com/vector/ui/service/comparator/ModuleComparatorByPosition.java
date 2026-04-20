package com.vector.ui.service.comparator;

import java.util.Comparator;

import com.vector.ui.commons.dto.module.ModuleDTO;

public class ModuleComparatorByPosition implements Comparator<ModuleDTO> {

    @Override
    public int compare(ModuleDTO prev, ModuleDTO next) {
        return Comparator.comparing(ModuleDTO::getPosition, Comparator.nullsFirst(Comparator.naturalOrder())).compare(prev, next);
    }
}
