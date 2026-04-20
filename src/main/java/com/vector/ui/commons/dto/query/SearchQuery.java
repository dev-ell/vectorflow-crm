package com.vector.ui.commons.dto.query;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SearchQuery {

    private List<Filter> filters;

    private Sort sort;

    private int pageNumber = 1;

    private int numRecords = 10;

}
