<!--/ Preview Lead Model-->
<div id="previewLeadModel" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-popup-outer">
   <form action="javascript:void(0);">
      <div class="zc-popup-sidebar">
         <div class="zc-popup-top ">
            <div class="zc-popup-title">
               <h2>Preview Form</h2>
            </div>
            <#if !url?starts_with('/templates')>
               <div class="zcactive zc-SumoSelect">
                  <div class="form-group">
                     <select class="custom-new-select" id="preview-role-select">
                        <#list rolesMap as key, value>
                           <option value="${key?c}">
                              ${value}
                           </option>
                        </#list>
                     </select>
                  </div>
               </div>
            </#if>
            <div class="zc-popup-close">
               <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
            </div>
         </div>
         <div class="zc-popup-form">
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <button type="submit" class="zc-btn zc-btn-primary">OK</button>
         </div>
      </div>
   </form>
   <div class="zc-form-fields" id="preview-form" hidden>
      <h4>Lead Information</h4>
      <div class="row">
         <div class="col-md-6 row-1">
         </div>
         <div class="col-md-6 row-2">
         </div>
      </div>
   </div>
   <div class="form-group upper-group d-none" id="input-div">
      <span class="form-title">First Name</span>
      <input class="form-control" type="text">
   </div>
   <div style="visibility:hidden" class="form-group upper-group" id="dummyArrayDiv">
      <span class="form-title">First Name</span>
      <input class="form-control" type="text">
   </div>
   <div class="form-group upper-group form-comment d-none" id="textarea-div">
      <span class="form-title">Description</span>
      <textarea class="form-control comment-group" rows="1" id="comment" name="text"></textarea>
   </div>
   <div class="form-group upper-group d-none" id="single-select-div">
      <span class="form-title">Pipepline Stage</span>
      <select class="custom-new-select-dynamic">
         <option value="Select-Something">Open Leads</option>
      </select>
   </div>
   <div class="form-group upper-group d-none" id="multi-select-div">
      <span class="form-title">Lead Owner</span>
      <select class="custom-new-select-dynamic" multiple>
         <option value="Select-Something">Rajendra Kumar</option>
      </select>
   </div>
   <div class="zc-checkbox d-none" id="checkbox-div">
      <div class="md-checkbox">
         <input id="mandate-19" type="checkbox" checked="">
         <label for="mandate-19">Mark This Checkbox</label>
      </div>
   </div>
   <div class="">&nbsp;</div>
</div>