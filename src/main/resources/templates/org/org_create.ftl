<#include "/main.ftl">
<@mainFrame title="Templates">
<main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
  <div class="main-inner nomargin">
    <div class="zctabcontent innertemplate">
      <div class="adminform">
        <form action="/org/create" method="post" id="templateForm" enctype="multipart/form-data">
          <#-- <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" /> -->
          <div class="admincheckbar">
            <div class="vectortooltiphover">
            </div>
          </div>
          <div class="templateformwrap">
            <div class="temformtitle">
              <h2>Create Organization</h2>
              <p>Create your frist organization for your CRM.</p>
            </div>
            <#-- org name -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">Org Name</span>
                  <input class="form-control" name="name" id="define-template-name" type="text" value="${orgCreationFormDto.name!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- industry name -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">industry Name</span>
                  <input class="form-control" name="industryName" id="define-template-name" type="text" value="${orgCreationFormDto.industryName!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- owner name -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">Owner Name</span>
                  <input class="form-control" name="ownerName" id="define-template-name" type="text" value="${orgCreationFormDto.ownerName!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- mobile name -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">mobile</span>
                  <input class="form-control" name="mobile" id="define-template-name" type="text" value="${orgCreationFormDto.mobile!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- email  -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">email</span>
                  <input class="form-control" name="email" id="define-template-name" type="text" value="${orgCreationFormDto.email!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- web url -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">web url</span>
                  <input class="form-control" name="webUrl" id="define-template-name" type="text" value="${orgCreationFormDto.webUrl!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- address -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">address</span>
                  <input class="form-control" name="address" id="define-template-name" type="text" value="${orgCreationFormDto.address!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- citty -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">city</span>
                  <input class="form-control" name="city" id="define-template-name" type="text" value="${orgCreationFormDto.city!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- state -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">state</span>
                  <input class="form-control" name="state" id="define-template-name" type="text" value="${orgCreationFormDto.state!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
            <#-- country -->
            <div class="row">
              <#-- name -->
              <div class="col-md-12">
                <div class="form-group upper-group">
                  <span class="form-title">country</span>
                  <input class="form-control" name="country" id="define-template-name" type="text" value="${orgCreationFormDto.country!''}">
                  <@errorBlock />
                </div>
              </div>
            </div>
          </div>
          <div class="zc-btn-group d-flex align-items-center fixedgrup">
            <button type="submit" class="zc-btn zc-btn-primary">Create</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</main>
</@mainFrame>
<#macro errorBlock>
<span class="error-text d-none">
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_4579_9870)">
      <path d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_4579_9870">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
  <span class='error-msg-tag'>Module name already exists</span>
</span>
</#macro>

<script type="text/javascript" src="/js/crm/org/org-create.js"></script>