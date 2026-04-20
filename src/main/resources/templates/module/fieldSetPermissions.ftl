      <!--/ Fields Set Permissions side panel-->
      <#if !url?starts_with('/templates')>
         <div id="setPermissionModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
            <form action="#">
               <div class="zc-popup-sidebar ">

                  <div class="zc-popup-top">
                     <div class="zc-popup-title">
                        <h2>Set Permission - <span class="set-permission-popup-label">Lead Source<span></h2>
                     </div>
                     <div class="zc-popup-close">
                        <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                     </div>
                  </div>
                  <div class="zc-popup-form zc-tablebox">

                     <div class="zc-form-fields">
                        <div class="row">
                           <div class="col-md-12">
                              <div class="zc-tablewrap ">
                                 <table class="hovertable">
                                    <tr>
                                       <th>Roles</th>
                                       <th class="thcenter">Read and Write</th>
                                       <th class="thcenter">Read Only</th>
                                       <th class="thcenter">Don't Show</th>
                                    </tr>
                                    <#list rolesMap as key, value>
                                       <tr>
                                          <td><span class="tdname">${value}</span> </td>
                                          <td class="zc-radio-td">
                                             <div class="form-group">
                                                <div class="zc-radio">
                                                   <input type="radio" name="${key?c}" id="rw-${key?c}" value="${key?c}">
                                                   <label>&nbsp;</label>
                                                </div>
                                             </div>
                                          </td>
                                          <td class="zc-radio-td">
                                             <div class="form-group">
                                                <div class="zc-radio">
                                                   <input type="radio" name="${key?c}" id="r-${key?c}" value="${key?c}">
                                                   <label>&nbsp;</label>
                                                </div>
                                             </div>
                                          </td>
                                          <td class="zc-radio-td">
                                             <div class="form-group">
                                                <div class="zc-radio">
                                                   <input type="radio" name="${key?c}" id="h-${key?c}" value="${key?c}">
                                                   <label>&nbsp;</label>
                                                </div>
                                             </div>
                                          </td>
                                       </tr>
                                    </#list>
                                 </table>
                              </div>
                           </div>
                        </div>
                     </div>

                  </div>
                  <div class="zc-btn-row d-flex align-items-center">
                     <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                     <button type="button" class="zc-btn zc-btn-primary" id="update-permissions"> Update</button>
                  </div>

               </div>
            </form>
            <div class="">&nbsp;</div>
         </div>
      </#if>