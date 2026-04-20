<!--/ Account Setting Model start-->
<div id="AccountSettingLayout" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
  <form action="add-field-layout.html">
    <div class="zc-popup-sidebar zc-sm-sidebar accountsetting-popup">
      <#assign name=userDetails.fullName!'User${userDetails.id?c}'>
      <div class="zc-popup-top">
        <div class="zc-popup-title">
          <figure class="roundboxname">
            <#if (name?last_index_of(' ')) == -1>
            ${name[0]}
            <#else>
            ${name[0] + name[name?last_index_of(' ')+1]} 
            </#if>
          </figure>
          <div class="centeraltoptext">
            <h id="userName" data-user-name="${name}">
            ${name}</h3>
            <ul class="centeraluser">
              <li>
                <i id="centeralUserId" data-user-id="${userDetails.id?c}" <#if userDetails.organizationDetails?? >data-org-id="${userDetails.organizationDetails.id?c}"</#if> ><img src="/images/user-tag.svg" alt="user-tag.svg"></i>
                ${userDetails.id?c}
              </li>
              <li>
                <div class="copyicon vectortooltiphover">
                  <a class="zc-hover-icon">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M8.5 6.7V8.2C8.5 10.2 7.7 11 5.7 11H3.8C1.8 11 1 10.2 1 8.2V6.3C1 4.3 1.8 3.5 3.8 3.5H5.3M8.5 6.7H6.9C5.7 6.7 5.3 6.3 5.3 5.1V3.5M8.5 6.7L5.3 3.5M5.8 1H7.8M3.5 2.5C3.5 1.67 4.17 1 5 1H6.31M11 4V7.095C11 7.87 10.37 8.5 9.595 8.5M11 4H9.5C8.375 4 8 3.625 8 2.5V1L11 4Z"
                        stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round"
                        stroke-linejoin="round" />
                    </svg>
                  </a>
                  <span class="vector-tootip">Copy</span>
                </div>
              </li>
            </ul>
            <ul class="accountoutbtns">
              <li>
                <a href="#">
                  <i>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10.5801 7.89961C9.8906 8.57392 8.96451 8.95148 8.0001 8.95148C7.03568 8.95148 6.10959 8.57392 5.4201 7.89961C4.40273 7.9453 3.44109 8.37732 2.73127 9.10758C2.02145 9.83784 1.61689 10.8114 1.6001 11.8296V13.1196C1.6001 13.4591 1.73495 13.7847 1.975 14.0247C2.21505 14.2648 2.54062 14.3996 2.8801 14.3996H13.1201C13.4596 14.3996 13.7851 14.2648 14.0252 14.0247C14.2652 13.7847 14.4001 13.4591 14.4001 13.1196V11.8296C14.3833 10.8114 13.9787 9.83784 13.2689 9.10758C12.5591 8.37732 11.5975 7.9453 10.5801 7.89961Z"
                        stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                      <path
                        d="M8.0001 8.95961C8.97609 8.95961 9.91212 8.5719 10.6023 7.88176C11.2924 7.19163 11.6801 6.25561 11.6801 5.27961C11.6801 4.30361 11.2924 3.36759 10.6023 2.67746C9.91212 1.98732 8.97609 1.59961 8.0001 1.59961C7.0241 1.59961 6.08808 1.98732 5.39794 2.67746C4.70781 3.36759 4.3201 4.30361 4.3201 5.27961C4.3201 6.25561 4.70781 7.19163 5.39794 7.88176C6.08808 8.5719 7.0241 8.95961 8.0001 8.95961Z"
                        stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </i>
                  My Account
                </a>
              </li>
              <li>
                <a href="/logout">
                  <i>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.93341 5.04016C6.14008 2.64016 7.37341 1.66016 10.0734 1.66016H10.1601C13.1401 1.66016 14.3334 2.85349 14.3334 5.83349V10.1802C14.3334 13.1602 13.1401 14.3535 10.1601 14.3535H10.0734C7.39341 14.3535 6.16008 13.3868 5.94008 11.0268M10.0001 8.00016H2.41341M3.90008 5.76682L1.66675 8.00016L3.90008 10.2335"
                        stroke="#292D32" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </i>
                  Sign Out
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="zc-popup-close">
          <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form">
        <div class="aclist">
          <h3>My Organization</h3>
          <div class="notbooktag">
            <figure>
              <#assign value = (userDetails.organizationDetails.name)!"test" />
              <#if ((value?trim!'O')?last_index_of(' ')) == -1>
              ${(value?trim!'O')[0]}
              <#else>
              ${(value?trim!'N')[0] +
              (value?trim!'N')[(value?trim!'N')?last_index_of(' ')+1]} 
              </#if>
            </figure>
            <div class="dote-icon dropdownsubmenu">
              <a href="#" class="inviteuserclk">${(userDetails.organizationDetails.name)!""}
              <i><img src="/images/down.svg" alt="down.svg"></i>
              </a>
              <div class="btnsubmenu btnsetting">
                <ul>
                  <#list orgDetails as orgDetail>
                  <#if (orgDetail??)>
                  <li>
                    <div class="leadiner">
                      <a href="javascript:void(0);" class="invitebulkclick">
                        <figure class="navybluedate">
                          <#assign value = (orgDetail.name)!"" />
                          <#if ((value?trim!'O')?last_index_of(' ')) == -1>
                          ${(value?trim!'O')[0]}
                          <#else>
                          ${(value?trim!'N')[0] +
                          (value?trim!'N')[(value?trim!'N')?last_index_of(' ')+1]} 
                          </#if>
                        </figure>
                        <div class="leadname">
                          <h3>${orgDetail.name!""}</h3>
                          <p>${(userDetails.roles[0].name)!""}</p>
                        </div>
                      </a>
                    </div>
                  </li>
                  </#if>
                  </#list>
                </ul>
                <div class="new-organization">
                  <a href="javascript:void(0);" class="organizationclick">
                    <i>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 6H11M6 11V1" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                          stroke-linejoin="round" />
                      </svg>
                    </i>
                    Create New Organization
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="aclist" style='display:none;'>
          <h3>Subscription</h3>
          <div class="notbooktag subscriptiontag">
            Enterprise trial expires (8 days left)
            <a href="#">Upgrade</a>
            <p>Try Other Editions</p>
          </div>
        </div>
        <div class="aclist">
          <h3>Need Help?</h3>
          <ul>
            <li>
              <a href="#"><i>
              <img src="/images/colorfullmessages.svg" alt="colorfullmessages.svg">
              </i>
              <span>Chat with Us</span></a>
            </li>
            <li>
              <a href="#"><i>
              <img src="/images/writeus.svg" alt="writeus.svg">
              </i>
              <span>Write to us</span></a>
            </li>
            <li>
              <a href="#"><i>
              <img src="/images/play-circle01.svg" alt="play-circle01.svg">
              </i>
              <span>Take a tour</span></a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>
<!--/ Account Setting Model End-->