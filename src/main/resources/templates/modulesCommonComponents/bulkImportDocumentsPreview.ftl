<div id="ImportLeadPreviewModel" class="zc-right-fixed-model zc-popup-outer d-flex previewmodel">
   <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar zc-lg-slidebar filter-preview">
         <div class="zc-popup-top">
            <div class="popbackouter d-flex">
               <div class="vectortooltiphover"> <a href="javascript:void(0);" class="backbtn zc-hover-icon bulkimportleadsclick"> <i class="zc-icon-22"></i> </a> <span
                     class="vector-tootip">Back to import lead in bulk </span> </div>
               <div class="zc-popup-invite">
                  <h2>Preview</h2>
                  <p class="form-role">Following leads are uploading in your workflow.</p>
               </div>
            </div>
            <div class="zc-popup-close"> <a href="#" class="zc-close"><i class="zc-icon-03"></i></a> </div>
         </div>
         <div class="zc-popup-form zc-tablebox">
            <div class="zc-form-fields" id="pageParenr">
               <div class="zc-wraning zc-denger mt-0 d-none" id="previewErrorBox"> <i><img src="/images/Error1.svg" alt=""></i><span>There is a mismatch in your values.</span>
                  <p>Error found in 3 leads out of 1000 leads.<a href="#" class="showall showmodul">Show All Errors</a></p> <button type="button"
                     class="zc-btn zc-btn-warning reuploadclick">Re-Upload</button>
               </div>
               <div class="row">
                  <div class="col-md-12 ">
                     <div class="zc-tablewrap zc-tabfile">
                        <table class="hovertable">
                           <thead id="previewTableHead">
                              <tr class="headerRow">
                                 <th>Lead Name</th>
                                 <th>Email</th>
                                 <th>Mobile Numer</th>
                                 <th>Pipeline Stage</th>
                                 <th>Lead Owner</th>
                                 <th>Estimate Closing Date</th>
                              </tr>
                           </thead>
                           <tbody id="previewTableBody">
                              <tr>
                                 <td><span>Nihanshu Jangid</span></td>
                                 <td><span>nihanshu.jangid@gmail.com</span></td>
                                 <td><span>9929344534</span></td>
                                 <td><span>Open Lead</span></td>
                                 <td><span>Rajendra Kumar Prajapati</span></td>
                                 <td><span>23 Jan, 2023</span></td>
                              </tr>
                           </tbody>
                        </table>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center"> <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a> <button type="button"
               class="zc-btn zc-btn-primary successnewbuttonclk" id="importButton">Import Leads</button> </div>
      </div>
   </form>
   <div class="zc-overlay">&nbsp;</div>
</div>

<div id="smallerloop2" class="d-none">
   <li class="nums2">
      <a class=""></a>
   </li>`
</div>

<div id="highloop2" class="d-none">
   <li class="first2 ev">
      <a class="active "><span>1</span></a>
   </li>
   <li class="left-dots2 nums2">
      <a>2</a>
   </li>
   <div id="replacePages2">
      <li class="nums2">
         <a id="one2" data-page="3">3</a>
      </li>
      <li class="nums2">
         <a id="two2" data-page="3">4</a>
      </li>
      <li class="nums2">
         <a id="three2" data-page="3">5</a>
      </li>
   </div>
   <li class="right-dots2 nums">
      <a>...</a>
   </li>
   <li class="last2">
      <!--  Total number of pages  -->
      <a id="changePage2"></a>
   </li>
</div>

<div id="elem2" class="pagination d-none pagination-parent">
   <ul class="pagination-ul2">
      <!-- back button   -->
      <li>
         <a href="javascript:void(0);" class="prev-btn2 disabled">
            <i>
               <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                     stroke-linejoin="round"></path>
                  <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round">
                  </path>
               </svg>
            </i>
         </a>
      </li>

      <!-- formard  button   -->
      <li>
         <a href="javascript:void(0);" class="next-btn2">
            <i>
               <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                     stroke-linejoin="round"></path>
                  <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round">
                  </path>
               </svg>
            </i>
         </a>
      </li>
   </ul>
</div>`

<script>
  let pageObjBulkImport = {
    currentPage: 1,
    eventLabel: 'pageChangedEventBulkImport',
  };
</script>

<script type="text/javascript" src="/js/crm/leadsModule/previewPagination.js"></script>
<script id="customPaginationJS" type="text/javascript" src="/js/crm/leadsModule/CLMCustomPagination.js"></script>
<script id="customPaginationJS" type="text/javascript" src="/js/crm/leadsModule/bulkImportPreviewPagination.js"></script>