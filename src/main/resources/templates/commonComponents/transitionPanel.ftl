<div
  id="EstContactModal"
  class="zc-right-fixed-model zc-popup-outer est-contact">
  <form action="#">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <!-- transition name -->
        <div class="zc-popup-title">
          <h2 id="selectedTransitionName">
          </h2>
        </div>
        <!-- transition panel close icon   -->
        <div class="zc-popup-close transition-close">
          <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form">
        <!-- form data   -->
        <div class="zc-form-fields">
          <#-- greet name and message -->
          <div class="greet-text">
            <p id="loggedInUserName">DummyName Hi Rajendra,</p>
            <p id="transitionInfoNote">Dummytext</p>
          </div>
          <#-- required fields forms -->
          <div class="row" id="requiredFieldsDiv">
          </div>
          <#--  to clone  -->
          <div class="row d-none">
            <#--  type input  -->
            <div class="col-md-6 transition-event" id="cloneSingleline">
              <div class="mobile-fields">
                <div class="form-group upper-group">
                  <span class="form-title">Mobile Number</span>
                  <input class="form-control" type="tel" value=''>
                </div>
              </div>
            </div>
            <#--  type input  -->
            <div class="col-md-6">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Email</span>
                <input class="form-control" type="text" value="">
              </div>
            </div>
            <#--  single selecct  -->
            <div class="col-md-6 transition-event" id="cloneSingleSelect">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Pipepline Stage</span>
                <select class="custom-new">
                  <option value="Select-Something">Open Leads</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Finance">Finance</option>
                  <option value="Investment">Investment</option>
                  <option value="Production">Production</option>
                  <option value="Technology">Technology</option>
                </select>
              </div>
            </div>
            <#--  multi select  -->
            <div class="col-md-6 transition-event" id="cloneMultiSelect">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Lead Owner</span>
                <select class="custom-new" multiple>
                  <option value="some value"></option>
                </select>
              </div>
            </div>
            <#--  type input  -->
            <div class="col-md-6">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Zip Code</span>
                <input class="form-control" type="text" value="">
              </div>
            </div>
            <#--  type input  -->
            <div class="col-md-6">
              <div class="form-group upper-group not-mid dateinput">
                <span class="form-title">Estimate Closing Date</span>
                <input class="form-control" type="text" value="">
                <i class="zc-icon-27"></i>
              </div>
            </div>
            <#--  type multiline  -->
            <div class="col-md-12 transition-event" id="cloneMultiline">
              <div class="form-group upper-group form-comment">
                <span class="form-title">Description</span>
                <textarea class="form-control comment-group" rows="5" id="comment02" name="text"></textarea>
              </div>
            </div>
            <#--  type checkbox  -->
            <div class="col-md-6 transition-event" id="cloneCheckbox">
              <div class="zc-checkbox zc-checkboxnospace">
                <div class="md-checkbox">
                  <input id="mark01" type="checkbox" checked="">
                  <label for="mark01">Mark This Checkbox</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <#-- cancel save buttons -->
        <ul class="est-tag-list" id="transitionBoxes">
          <li>
            <a href="javascript:void(0);" class="zc-btn zc-btn-border cancel-button zc-close">Cancel</a>
          </li>
          <li>
            <a href="javascript:void(0);" class="zc-btn zc-btn-primary" id="saveTransition"> Save</a>
          </li>
        </ul>
      </div>
      <!-- preview div -->
      <#if currentState?has_content>
      <div class="est-preview">
        <div class="est-preview-wrap">
          <h3 class="preview-heading">Preview</h3>
          <div class="preview-main">
            <div class="left-preview">
              <div class="not-cont-wrap">
                <div class="step-tag">
                  <span>Current Stage</span>
                  <a href="javascript:void(0);" class="preview-tag">
                    ${currentState.value}
                  </a>
                </div>
              </div>
            </div>
            <div class="right-preview">
              <div class="scrollpreviewwrap">
                <#list nextPossibleTransitions as transition>
                  <div class="mid-process">
                    <div class="transitionprogress">
                      <div class="step-tag">
                        <span>Transitions</span>
                        <a href="javascript:void(0);" class="preview-tag">${transition.transitionName}</a>
                      </div>
                      <div class="final-process">
                        <div class="step-tag">
                          <span>Next Stage</span>
                          <a href="javascript:void(0);" class="preview-tag">${(transition.connectedStateName??)?then(transition.connectedStateName, '')}</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </#list>
              </div>
            </div>
          </div>
        </div>
      </div>
      </#if>
    </div>
  </form>
  <div class="zc-overlay">&nbsp;</div>
</div>