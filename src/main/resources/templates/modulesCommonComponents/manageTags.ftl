<!-- Manage Tag Model start -->
<div id="ManageTagModel" class="manage-tag-model zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form action="manage-group.html">
        <div class="zc-popup-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title zc-popup-invite flex-wrap">
                    <h2>Manage Tags
                        <span class="form-role">Here is the list of tags available you can rename or delete them.
                        </span>
                    </h2>
                    <!-- <a href="#">Edit Page Layout</a> -->
                </div>
                <div class="zc-popup-close">
                    <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form zc-add-new">
                <div class="addon-newtag">
                    <div class="tag-adder">
                        <p>Enter Tag Name</p>
                        <div class="adder-wrap">
                            <div class="zcnew-tag">
                                <ul class="drop-wrap">
                                    <li class="profile_wrap dropdownsubmenu">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                            <span class="color-dot">
                                            </span>
                                            <i class="zc-icon-21 arrow"></i>
                                        </a>
                                        <div class="btnsubmenu">
                                            <h3>Color</h3>
                                            <p>Hit ‘Return’ to save this tag and Esc to cancel</p>
                                            <ul class="new-tag-color-select">
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot greydot active">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot hardpinkdot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot yellowdot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot lightylwdot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot greendot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot bluedot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot purpledot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot drkgrndot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        <span class="select-color-dot ltpinkdot">
                                                            <img class="select-color" src="/images/check1.svg" alt="">
                                                        </span>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                                <input type="text" class="zcinput" id="new-tag-label">
                            </div>
                            <div class="multiactionbtn ">
                                <a href="javascript:void(0);" class="addleadclk">Save</a>
                            </div>
                        </div>
                        <div class="upper-group" style="display:none">
                            <span class="error-text">Tag already exists</span>
                        </div>
                    </div>
                    <div class="tag-limit">
                        <p>Tags Used: <span class="used">
                                ${tags?size}
                            </span>/25 </p>
                    </div>
                </div>
                <div class="zc-tablewrap">
                    <table class="hovertable">
                        <thead>
                            <tr>
                                <th>Tag Name</th>
                                <th>Last Modified By</th>
                                <th>&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr hidden>
                                <td class="zc-nameimg tag-detailer">
                                    <div class="leadiner">
                                        <a href="javascript:void(0);">
                                            <figure class="circleTag" style="background-color:#fad0cf; color:black;">Tag</figure>
                                        </a>
                                    </div>
                                </td>
                                <td class="zc-nameimg zc-reportingto tag-detailer">
                                    <div class="leadiner">
                                        <#assign userName=userDetails.fullName?default("User")>
                                            <#assign firstLetter=userName?substring(0,1)?capitalize>
                                                <#assign secondLetter=userName?substring((userName?last_index_of(" "))+1,(userName?last_index_of(" "))+2)?capitalize>
                                        <#assign initials = firstLetter>
                                        <#if (userName?last_index_of(" "))!=-1>
                                            <#assign initials = firstLetter + secondLetter>
                                        </#if>
                                        <figure class=" navybluedate">
                                            ${initials}
                                        </figure>
                                        <div class="leadname">
                                            <h3>
                                                ${userName}
                                            </h3>
                                            <div class="leaddate">
                                                <#assign now=.now>
                                                    ${now?string('dd MMM, yyyy')}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td class="zc-actiontd tag-detailer">
                                    <div class="actionouter vectortooltiphover">
                                        <a href="javascript:void(0)" class="tag-edit-btn zc-action-dots">
                                            <i>
                                                <img src="/images/editicon.svg" alt="editicon.svg">
                                            </i>
                                        </a>
                                        <span class="vector-tootip">Edit</span>
                                    </div>
                                    <div class="actionouter vectortooltiphover">
                                        <a href="javascript:void(0)" class="zc-action-dots zc-remove-delate">
                                            <i>
                                                <svg width="16" height="17" viewBox="0 0 18 20" fill="none"
                                                    xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                        stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                        stroke-linejoin="round"></path>
                                                </svg>
                                            </i>
                                        </a>
                                        <span class="vector-tootip">Delete</span>
                                    </div>
                                </td>
                                <td class="manage-tag-editer">
                                    <div class="manage-tag-editerwrap">
                                        <div class="addon-newtag">
                                            <div class="tag-adder">
                                                <div class="adder-wrap">
                                                    <div class="zcnew-tag">
                                                        <ul class="drop-wrap">
                                                            <li class="profile_wrap dropdownsubmenu">
                                                                <a href="javascript:void(0);"
                                                                    class="zc-btn zc-btn-border zcright-arrow">
                                                                    <span class="color-dot">
                                                                    </span>
                                                                    <i class="zc-icon-21 arrow"></i>
                                                                </a>
                                                                <div class="btnsubmenu">
                                                                    <h3>Color</h3>
                                                                    <p>Hit ‘Return’ to save this tag and Esc to cancel</p>
                                                                    <ul class="edit-tag-color-select">
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot greydot active">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot hardpinkdot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot yellowdot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot lightylwdot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot greendot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot bluedot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot purpledot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot drkgrndot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0)">
                                                                                <span class="select-color-dot ltpinkdot">
                                                                                    <img class="select-color" src="/images/check1.svg"
                                                                                        alt="">
                                                                                </span>
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                        <input type="text" class="zcinput">
                                                    </div>
                                                    <div class="multiactionbtn ">
                                                        <a href="javascript:void(0);" class="zc-btn zc-btn-primary update-tag-btn">Save</a>
                                                        <a href="javascript:void(0);" class="change-close zc-btn zc-btn-border">Cancel</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <#list tags as tag>
                                <tr data-tag-id=${tag.id?c}>
                                    <td class="zc-nameimg tag-detailer">
                                        <div class="leadiner">
                                            <a href="javascript:void(0);">
                                                <figure class="circleTag" style="background-color:${tag.color}; color:black;">
                                                    ${tag.label}
                                                </figure>
                                            </a>
                                        </div>
                                    </td>
                                    <td class="zc-nameimg zc-reportingto tag-detailer">
                                        <div class="leadiner">
                                            <#list users as key,value>
                                                <#if tag.updatedBy==key>
                                                    <#assign updatedBy=value?trim>
                                                </#if>
                                            </#list>
                                            <#assign firstLetter=updatedBy?substring(0,1)?capitalize>
                                                <#assign secondLetter=updatedBy?substring((updatedBy?last_index_of(" "))+1,(updatedBy?last_index_of(" "))+2)?capitalize>
                                            <#assign initials = firstLetter>
                                            <#if (updatedBy?last_index_of(" "))!=-1>
                                                <#assign initials = firstLetter + secondLetter>
                                            </#if>
                                            <figure class=" navybluedate">
                                                ${initials}
                                            </figure>
                                            <div class="leadname">
                                                <h3>
                                                    ${updatedBy}
                                                </h3>
                                                <div class="leaddate">
                                                    ${tag.updatedAt?string('dd MMM, yyyy')}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="zc-actiontd tag-detailer">
                                        <div class="actionouter vectortooltiphover">
                                            <a href="javascript:void(0)" class="tag-edit-btn zc-action-dots">
                                                <i>
                                                    <img src="/images/editicon.svg" alt="editicon.svg">
                                                </i>
                                            </a>
                                            <span class="vector-tootip">Edit</span>
                                        </div>
                                        <div class="actionouter vectortooltiphover">
                                            <a href="javascript:void(0)" class="zc-action-dots zc-remove-delate">
                                                <i>
                                                    <svg width="16" height="17" viewBox="0 0 18 20" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                            stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                            stroke-linejoin="round"></path>
                                                    </svg>
                                                </i>
                                            </a>
                                            <span class="vector-tootip">Delete</span>
                                        </div>
                                    </td>
                                    <td colspan="3" class="manage-tag-editer">
                                        <div class="manage-tag-editerwrap">
                                            <div class="addon-newtag">
                                                <div class="tag-adder">
                                                    <div class="adder-wrap">
                                                        <div class="zcnew-tag">
                                                            <ul class="drop-wrap">
                                                                <li class="profile_wrap dropdownsubmenu">
                                                                    <a href="javascript:void(0);"
                                                                        class="zc-btn zc-btn-border zcright-arrow">
                                                                        <span class="color-dot">
                                                                        </span>
                                                                        <i class="zc-icon-21 arrow"></i>
                                                                    </a>
                                                                    <div class="btnsubmenu">
                                                                        <h3>Color</h3>
                                                                        <p>Hit ‘Return’ to save this tag and Esc to cancel</p>
                                                                        <ul class="edit-tag-color-select">
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot greydot active">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot hardpinkdot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot yellowdot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot lightylwdot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot greendot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot bluedot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot purpledot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot drkgrndot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0)">
                                                                                    <span class="select-color-dot ltpinkdot">
                                                                                        <img class="select-color" src="/images/check1.svg"
                                                                                            alt="">
                                                                                    </span>
                                                                                </a>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                            <input type="text" class="zcinput">
                                                        </div>
                                                        <div class="multiactionbtn ">
                                                            <a href="javascript:void(0);" class="zc-btn zc-btn-primary update-tag-btn">Save</a>
                                                            <a href="javascript:void(0);" class="change-close zc-btn zc-btn-border">Cancel</a>
                                                        </div>
                                                    </div>
                                                    <div class="upper-group" style="display:none">
                                                        <span class="error-text">Tag already exists</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </#list>
                        </tbody>
                    </table>
                    <#if tags?size==0>
                        <div class="zc-empty-group">
                            <div class="img_cont">
                                <img src="/images/empty-chat.png" alt="empty chat">
                            </div>
                            <div class="zc-empty-group-content">
                                <h2>Nothing Here</h2>
                                <p>There are no tags available.</p>
                            </div>
                        </div>
                        <#else>
                    </#if>
                </div>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<div id="deleteTagModel" class="zc-right-fixed-model zc-popup-outer zc-popup-center overlay-custom-class">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Delete Tag?</h2>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="zc-form-fields">
                    <div class="row">
                        <div class="col-md-12">
                            <p class="report-wrap">The tag 'Cold' will be removed from all lead associated with it. Are you sure you want to delete?</p>
                            <input type = text hidden>
                        </div>
                    </div>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="cancel-delete zc-btn zc-btn-border">Cancel</a>
                <button type="submit" class="zc-btn zc-btn-warning">Delete</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<!--/ Edit lead Model-->
<div id="tag-deleted-success" class="zc-right-fixed-model zc-popup-outer zc-popup-center invited-popup overlay-custom-class">
   <form action="#"> 
   <div class="zc-popup-sidebar zc-sm-sidebar">
      <div class="zc-popup-form">
            <div class="zc-form-fields">
               <div class="user-invited">
                   <div class="u-success-icon">
                        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M33.321 5.15659L34.6543 6.38841L34.9554 4.58024C34.9825 4.39648 35.0641 4.22558 35.1891 4.0906L36.398 2.73496L34.6273 2.41964C34.4448 2.39207 34.2759 2.30518 34.1456 2.17181L32.8214 0.936768L32.5112 2.74816C32.4923 2.93645 32.4109 3.11252 32.2807 3.24713L31.0749 4.61211L32.8425 4.91809C33.0231 4.94238 33.1911 5.02609 33.321 5.15659Z" fill="#FFB86F"/>
                            <path d="M1.3131 5.81868C0.943917 5.99754 0.935342 6.52036 1.29846 6.71123L3.91291 8.08551C4.19758 8.23515 4.54745 8.081 4.62915 7.76995L5.42394 4.74395C5.53242 4.33093 5.10665 3.98077 4.72234 4.16696L1.3131 5.81868Z" fill="#44D7B6"/>
                            <ellipse cx="33.9495" cy="39.6084" rx="1.40747" ry="1.44144" fill="#0099FF"/>
                            <circle opacity="0.11" cx="21" cy="21" r="21" fill="#59D5A0"/>
                            <circle cx="21" cy="21" r="16" fill="#59D5A0"/>
                            <path d="M19.8421 24.0052L27.0415 16.805C27.3729 16.4736 27.9101 16.4735 28.2415 16.8048V16.8048C28.5731 17.1361 28.5732 17.6736 28.2417 18.0051L19.8421 26.4047L15.0423 21.6048C14.711 21.2735 14.711 20.7364 15.0423 20.4051V20.4051C15.3736 20.0738 15.9107 20.0738 16.242 20.4051L19.8421 24.0052Z" fill="white"/>
                        </svg>
                   </div>
                  <div class="user-invited-content">
                    <p class="report-wrap"><b>Tag Deleted Successfully</b></p>
                  </div>
                  <div class="zc-popup-top">
                    <div class="zc-popup-close">
                       <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                 </div>
               </div>
            </div>
      </div>
   </div>
</form>
   <div class="">&nbsp;</div>
</div>