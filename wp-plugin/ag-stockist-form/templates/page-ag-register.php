<?php if (!defined('ABSPATH')) exit; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <title>Adams Gas — Stockist Registration</title>
    <link rel="icon" type="image/svg+xml" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>">
    <link rel="shortcut icon" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/css/form.css'); ?>">
</head>
<body>

    <!-- ========== NAVBAR ========== -->
    <nav class="navbar">
        <a href="#" class="navbar__brand">
            <img class="navbar__logo" src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>" alt="Adams Gas">
        </a>
        <span class="navbar__tag">Stockist Portal</span>
    </nav>

    <!-- ========== HERO ========== -->
    <section class="hero">
        <div class="hero__stripes"></div>
        <div class="hero__angle"></div>
        <div class="hero__content">
            <div class="hero__eyebrow">Stockist Registration</div>
            <h1 class="hero__title">Register Your Business Location</h1>
            <p class="hero__subtitle">Complete the form below to add your business to the Adams Gas stockist directory. Your details will appear on our website to help customers find you.</p>
        </div>
    </section>

    <!-- ========== FORM ========== -->
    <div class="form-wrapper">
        <div class="experience-panel" id="experiencePanel">
            <div class="experience-panel__top">
                <div class="experience-stat">
                    <span class="experience-stat__label">Completion</span>
                    <strong id="completionPercent">0%</strong>
                </div>
                <div class="experience-progress" aria-hidden="true">
                    <span class="experience-progress__fill" id="completionFill"></span>
                </div>
                <div class="experience-stat">
                    <span class="experience-stat__label">Required Left</span>
                    <strong id="requiredRemaining">9</strong>
                </div>
            </div>
            <div class="experience-actions">
                <button type="button" class="experience-btn" id="btnNextRequired">Jump to next required field (9 left)</button>
                <span class="draft-status" id="draftStatus" aria-live="polite">Draft not saved yet</span>
            </div>
            <div class="experience-sections" id="sectionJump"></div>
        </div>

        <form class="form-card" id="stockistForm" novalidate>

            <!-- Section 1: Business Details -->
            <div class="form-section" id="section-business-details" data-section-label="Business Details" data-required-section="true">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">01</div>
                        <h2 class="section-title">Business Details</h2>
                    </div>
                    <span class="section-badge">Required</span>
                </div>

                <div class="field-grid">
                    <div class="field">
                        <label class="field__label" for="companyName">
                            Company Name <span class="required">*</span>
                            <span class="field__hint">Trading name your customers would recognise</span>
                        </label>
                        <input type="text" class="field__input" id="companyName" name="companyName"
                               placeholder="e.g. Example Retail Ltd" required>
                        <div class="field__error" id="companyNameError">Please enter your company name</div>
                    </div>

                    <div class="field-row field-row--two">
                        <div class="field">
                            <label class="field__label" for="email">
                                Email <span class="required">*</span>
                                <span class="field__hint">Primary contact for stock enquiries</span>
                            </label>
                            <input type="email" class="field__input" id="email" name="email"
                                   placeholder="e.g. orders@example.co.uk" required>
                            <div class="field__error" id="emailError">Please enter a valid email address</div>
                        </div>

                        <div class="field">
                            <label class="field__label" for="phone">
                                Phone <span class="required">*</span>
                                <span class="field__hint">Public-facing business number</span>
                            </label>
                            <input type="tel" class="field__input" id="phone" name="phone"
                                   placeholder="e.g. 01234 567890" required>
                            <div class="field__error" id="phoneError">Please enter a valid phone number</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Section 2: Address -->
            <div class="form-section" id="section-address" data-section-label="Address" data-required-section="true">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">02</div>
                        <h2 class="section-title">Address</h2>
                    </div>
                    <span class="section-badge">Required</span>
                </div>

                <div class="field-grid">
                    <div class="field">
                        <label class="field__label" for="address1">
                            Address Line 1 <span class="required">*</span>
                            <span class="field__hint">Building name/number and street</span>
                        </label>
                        <input type="text" class="field__input" id="address1" name="address1"
                               placeholder="e.g. Unit 3, 12 High Street" required>
                        <div class="field__error" id="address1Error">Please enter your address</div>
                    </div>

                    <div class="field-row field-row--two">
                        <div class="field">
                            <label class="field__label" for="city">
                                City / Town <span class="required">*</span>
                            </label>
                            <input type="text" class="field__input" id="city" name="city"
                                   placeholder="e.g. Canterbury" required>
                            <div class="field__error" id="cityError">Please enter your city or town</div>
                        </div>

                        <div class="field">
                            <label class="field__label" for="county">
                                County / Region
                            </label>
                            <input type="text" class="field__input" id="county" name="county"
                                   placeholder="e.g. Kent">
                        </div>
                    </div>

                    <div class="field-row field-row--two">
                        <div class="field">
                            <label class="field__label" for="postcode">
                                Postcode <span class="required">*</span>
                            </label>
                            <input type="text" class="field__input" id="postcode" name="postcode"
                                   placeholder="e.g. CT1 2AB" required
                                   style="text-transform: uppercase;">
                            <div class="field__error" id="postcodeError">Please enter a valid UK postcode</div>
                        </div>

                        <div class="field">
                            <label class="field__label" for="country">Country</label>
                            <select class="field__input" id="country" name="country">
                                <option value="United Kingdom" selected>United Kingdom</option>
                                <option value="Ireland">Ireland</option>
                                <option value="France">France</option>
                                <option value="Netherlands">Netherlands</option>
                                <option value="Belgium">Belgium</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Section 3: Business Profile -->
            <div class="form-section" id="section-business-profile" data-section-label="Business Profile" data-required-section="false">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">03</div>
                        <h2 class="section-title">Business Profile</h2>
                    </div>
                    <span class="section-badge">Optional</span>
                </div>

                <div class="field-grid">
                    <div class="field-row field-row--two">
                        <div class="field">
                            <label class="field__label" for="businessType">
                                Business Type
                                <span class="field__hint">What kind of business are you?</span>
                            </label>
                            <select class="field__input" id="businessType" name="businessType">
                                <option value="" disabled selected>Select type&hellip;</option>
                                <option value="Independent Retailer">Independent Retailer</option>
                                <option value="Garden Centre">Garden Centre</option>
                                <option value="Petrol Station">Petrol Station</option>
                                <option value="Hardware Store">Hardware Store</option>
                                <option value="Caravan & Camping">Caravan &amp; Camping Shop</option>
                                <option value="Farm Shop">Farm Shop</option>
                                <option value="DIY Store">DIY Store</option>
                                <option value="Convenience Store">Convenience Store</option>
                                <option value="Tool Supplier">Tool Supplier</option>
                                <option value="Welding Equipment Supplier">Welding Equipment Supplier</option>
                                <option value="Tool Hire">Tool Hire</option>
                                <option value="Bottled Gas Supplier">Bottled Gas Supplier</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div class="field">
                            <label class="field__label" for="website">
                                Website
                                <span class="field__hint">Your business website address</span>
                            </label>
                            <input type="url" class="field__input" id="website" name="website"
                                   placeholder="e.g. https://www.example.co.uk">
                        </div>
                    </div>

                    <div class="field">
                        <label class="field__label" for="companyLogo">
                            Upload Company Logo
                            <span class="field__hint">Upload PNG, JPG, WEBP or SVG to display in admin listings</span>
                        </label>
                        <input type="file" class="field__input field__input--file" id="companyLogo" name="companyLogo" accept=".png,.jpg,.jpeg,.webp,.svg,image/*">
                        <input type="hidden" id="companyLogoData" name="companyLogoData">
                        <input type="hidden" id="companyLogoName" name="companyLogoName">
                        <div class="logo-preview" id="logoPreview" style="display:none;">
                            <img id="logoPreviewImage" class="logo-preview__image" alt="Company logo preview">
                            <div class="logo-preview__meta">
                                <span id="logoPreviewName" class="logo-preview__name"></span>
                                <button type="button" class="logo-preview__remove" id="btnRemoveLogo">Remove</button>
                            </div>
                        </div>
                    </div>

                    <div class="toggle-group" style="margin-top: 10px;">
                        <div class="toggle-row">
                            <div class="toggle-row__left">
                                <span class="toggle-row__label">Additional Depots / Sub-Stockists</span>
                                <span class="toggle-row__hint">Enable this if you operate extra service locations outside the main address</span>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="hasAdditionalLocations" name="hasAdditionalLocations">
                                <span class="toggle__track"></span>
                            </label>
                        </div>
                        <div class="conditional-field conditional-field--stacked" id="additionalLocationsField">
                            <div class="subsection-hint" style="margin-top: 8px;">Add each additional depot or sub-stockist location. Captures extra points for the directory without adding friction to the main form.</div>
                            <div class="depot-list" id="depotList"></div>
                            <div class="depot-add">
                                <button type="button" class="depot-add__btn" id="btnAddDepot">+ Add location</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Section 4: Services & Pricing -->
            <div class="form-section" id="section-services-pricing" data-section-label="Services &amp; Pricing" data-required-section="false">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">04</div>
                        <h2 class="section-title">Services &amp; Pricing</h2>
                    </div>
                </div>

                <div class="subsection-label">Services Offered</div>

                <div class="toggle-group">
                    <div class="toggle-row">
                        <div class="toggle-row__left">
                            <span class="toggle-row__label">Delivery Available</span>
                            <span class="toggle-row__hint">Do you deliver gas cylinders to customers?</span>
                        </div>
                        <label class="toggle">
                            <input type="checkbox" id="offersDelivery" name="offersDelivery">
                            <span class="toggle__track"></span>
                        </label>
                    </div>
                    <div class="conditional-field" id="deliveryRadiusField">
                        <div class="field" style="max-width: 220px;">
                            <label class="field__label" for="deliveryRadius">Delivery Radius</label>
                            <input type="number" class="field__input" id="deliveryRadius" name="deliveryRadius"
                                   placeholder="e.g. 10" min="1" max="100"
                                   style="height: 44px; font-size: 0.88rem;">
                            <span class="field__hint" style="display: block; margin-top: 4px;">Miles from your location</span>
                        </div>
                    </div>
                    <div class="toggle-row">
                        <div class="toggle-row__left">
                            <span class="toggle-row__label">Collection Available</span>
                            <span class="toggle-row__hint">Can customers collect from your premises?</span>
                        </div>
                        <label class="toggle">
                            <input type="checkbox" id="offersCollection" name="offersCollection" checked>
                            <span class="toggle__track"></span>
                        </label>
                    </div>
                </div>

                <div class="field-row field-row--two" style="margin-top: 18px;">
                    <div class="field">
                        <label class="field__label">
                            Equipment Sales
                            <span class="field__hint">Select one or more options</span>
                        </label>
                        <details class="multi-select" id="equipmentSales">
                            <summary class="multi-select__summary is-placeholder" data-placeholder="Select one or more options">
                                Select one or more options
                            </summary>
                            <div class="multi-select__menu">
                                <label class="multi-select__option"><input type="checkbox" name="equipmentSales" value="Welding equipment"><span>Welding equipment</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="equipmentSales" value="Propane equipment"><span>Propane equipment</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="equipmentSales" value="Butane equipment"><span>Butane equipment</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="equipmentSales" value="Hydroponics equipment"><span>Hydroponics equipment</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="equipmentSales" value="Balloon decorating equipment"><span>Balloon decorating equipment</span></label>
                            </div>
                        </details>
                    </div>
                    <div class="field">
                        <label class="field__label">
                            Other Gases Supplied
                            <span class="field__hint">Select one or more options</span>
                        </label>
                        <details class="multi-select" id="otherGasesSupplied">
                            <summary class="multi-select__summary is-placeholder" data-placeholder="Select one or more options">
                                Select one or more options
                            </summary>
                            <div class="multi-select__menu">
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="BOC"><span>BOC</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="Air Products"><span>Air Products</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="Air Liquide"><span>Air Liquide</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="Hobby Weld"><span>Hobby Weld</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="Flogas"><span>Flogas</span></label>
                                <label class="multi-select__option"><input type="checkbox" name="otherGasesSupplied" value="Own brand fuel gases"><span>Own brand fuel gases</span></label>
                            </div>
                        </details>
                    </div>
                </div>

                <div class="subsection-label" style="margin-top: 28px;">Pricing Model</div>

                <div class="radio-group radio-group--inline">
                    <div class="radio-card">
                        <input type="radio" name="pricingModel" id="pricingRRP" value="Adams Gas RRP" checked>
                        <label class="radio-card__label" for="pricingRRP">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">Adams Gas RRP</span>
                                <span class="radio-card__desc">Recommended retail prices</span>
                            </span>
                        </label>
                    </div>
                    <div class="radio-card">
                        <input type="radio" name="pricingModel" id="pricingOwn" value="Own Pricing">
                        <label class="radio-card__label" for="pricingOwn">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">Own Pricing</span>
                                <span class="radio-card__desc">You set your own prices</span>
                            </span>
                        </label>
                    </div>
                    <div class="radio-card">
                        <input type="radio" name="pricingModel" id="pricingMixed" value="Mixed">
                        <label class="radio-card__label" for="pricingMixed">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">Mixed</span>
                                <span class="radio-card__desc">Combination of both</span>
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Section 5: Product Range -->
            <div class="form-section" id="section-product-range" data-section-label="Product Range" data-required-section="false">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">05</div>
                        <h2 class="section-title">Product Range</h2>
                    </div>
                </div>
                <div class="subsection-hint" style="margin-top: -6px; margin-bottom: 16px;">Ensure selected range ties up with your stockist website listing.</div>

                <div class="subsection-label">All Gases / CO2</div>
                <div class="subsection-hint">Choose whether this stockist offers all gases, CO2-only, or Calor-only. Selecting a single-gas option locks category choices to match.</div>
                <div class="radio-group radio-group--inline" style="margin-bottom: 24px;">
                    <div class="radio-card">
                        <input type="radio" name="gasCoverage" id="gasCoverageAll" value="All Gases" checked>
                        <label class="radio-card__label" for="gasCoverageAll">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">All Gases</span>
                                <span class="radio-card__desc">Full gas range available</span>
                            </span>
                        </label>
                    </div>
                    <div class="radio-card">
                        <input type="radio" name="gasCoverage" id="gasCoverageCO2" value="CO2">
                        <label class="radio-card__label" for="gasCoverageCO2">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">CO2</span>
                                <span class="radio-card__desc">CO2-focused stockist</span>
                            </span>
                        </label>
                    </div>
                    <div class="radio-card">
                        <input type="radio" name="gasCoverage" id="gasCoverageCalorOnly" value="Calor Gas Only">
                        <label class="radio-card__label" for="gasCoverageCalorOnly">
                            <span class="radio-card__dot"></span>
                            <span class="radio-card__text">
                                <span class="radio-card__title">Calor Gas Only</span>
                                <span class="radio-card__desc">Restrict stock to Calor Gas only</span>
                            </span>
                        </label>
                    </div>
                </div>

                <div class="subsection-label">Products Stocked (Linked to Shop)</div>
                <div class="subsection-hint">Synced with the "Available at Stockists" product meta box and "Add Product to Stockists" bulk tool.</div>
                <div class="product-tools">
                    <button type="button" class="product-tools__btn" id="btnGasTypesSelectAll">Select all</button>
                    <button type="button" class="product-tools__btn" id="btnGasTypesClearAll">Deselect all</button>
                    <input type="search" class="product-tools__search" id="gasTypesSearch" placeholder="Search gases stocked" data-ui-control="true">
                </div>

                <div class="checkbox-grid" id="gasTypesGrid" style="margin-bottom: 28px;">
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasHeliumCanisters" name="gasTypes" value="Helium Canisters">
                        <label class="checkbox-card__label" for="gasHeliumCanisters">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Helium Canisters
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasMigWelding" name="gasTypes" value="MIG Welding Gas">
                        <label class="checkbox-card__label" for="gasMigWelding">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            MIG Welding Gas
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasTigWelding" name="gasTypes" value="TIG Welding Gas">
                        <label class="checkbox-card__label" for="gasTigWelding">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            TIG Welding Gas
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasCo2Bottles" name="gasTypes" value="CO2 Bottles">
                        <label class="checkbox-card__label" for="gasCo2Bottles">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            CO2 Bottles
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasBeerCellar" name="gasTypes" value="Beer & Cellar Gas">
                        <label class="checkbox-card__label" for="gasBeerCellar">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Beer &amp; Cellar Gas
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasDisposable" name="gasTypes" value="Disposable Gas Cylinders">
                        <label class="checkbox-card__label" for="gasDisposable">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Disposable Gas Cylinders
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasArgon" name="gasTypes" value="Argon Gas Bottles">
                        <label class="checkbox-card__label" for="gasArgon">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Argon Gas Bottles
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasCompressedAir" name="gasTypes" value="Compressed Air Gas Cylinders">
                        <label class="checkbox-card__label" for="gasCompressedAir">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Compressed Air Gas Cylinders
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasCalor" name="gasTypes" value="Calor Gas">
                        <label class="checkbox-card__label" for="gasCalor">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Calor Gas
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasNitrogen" name="gasTypes" value="Nitrogen Bottles">
                        <label class="checkbox-card__label" for="gasNitrogen">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Nitrogen Bottles
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="gasOxyfuel" name="gasTypes" value="Oxyfuel Gas">
                        <label class="checkbox-card__label" for="gasOxyfuel">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Oxyfuel Gas
                        </label>
                    </div>
                </div>

                <div class="subsection-label">Cylinder Size</div>
                <div class="subsection-hint">Select all cylinder sizes available</div>

                <div class="checkbox-grid" style="margin-bottom: 6px;">
                    <div class="checkbox-card">
                        <input type="checkbox" id="size1_5kg" name="cylinderSizes" value="1.5kg">
                        <label class="checkbox-card__label" for="size1_5kg">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            1.5kg
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size2l" name="cylinderSizes" value="2L">
                        <label class="checkbox-card__label" for="size2l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            2L
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size3_15kg" name="cylinderSizes" value="3.15kg">
                        <label class="checkbox-card__label" for="size3_15kg">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            3.15kg
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size4_2l" name="cylinderSizes" value="4.2L">
                        <label class="checkbox-card__label" for="size4_2l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            4.2L
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size6_35kg" name="cylinderSizes" value="6.35kg">
                        <label class="checkbox-card__label" for="size6_35kg">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            6.35kg
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size9_4l" name="cylinderSizes" value="9.4L">
                        <label class="checkbox-card__label" for="size9_4l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            9.4L
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size10l" name="cylinderSizes" value="10L">
                        <label class="checkbox-card__label" for="size10l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            10L
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size15kg" name="cylinderSizes" value="15kg">
                        <label class="checkbox-card__label" for="size15kg">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            15kg
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size20l" name="cylinderSizes" value="20L">
                        <label class="checkbox-card__label" for="size20l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            20L
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size34kg" name="cylinderSizes" value="34kg">
                        <label class="checkbox-card__label" for="size34kg">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            34kg
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="size50l" name="cylinderSizes" value="50L">
                        <label class="checkbox-card__label" for="size50l">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            50L
                        </label>
                    </div>
                </div>
            </div>

            <!-- Section 6: Opening Hours -->
            <div class="form-section" id="section-opening-hours" data-section-label="Opening Hours" data-required-section="true">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">06</div>
                        <h2 class="section-title">Opening Hours</h2>
                    </div>
                    <span class="section-badge">Required</span>
                </div>

                <div class="hours-preset">
                    <button type="button" class="hours-preset__btn" data-preset="standard">Mon–Fri 9–5</button>
                    <button type="button" class="hours-preset__btn" data-preset="extended">Mon–Sat 8–6</button>
                    <button type="button" class="hours-preset__btn" data-preset="allWeek">7 Days 9–5</button>
                </div>

                <div class="hours-grid" id="hoursGrid">
                    <div class="hours-row hours-row--closed" data-day="mon">
                        <span class="hours-row__day">Mon</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="tue">
                        <span class="hours-row__day">Tue</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="wed">
                        <span class="hours-row__day">Wed</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="thu">
                        <span class="hours-row__day">Thu</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="fri">
                        <span class="hours-row__day">Fri</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="sat">
                        <span class="hours-row__day">Sat</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                    <div class="hours-row hours-row--closed" data-day="sun">
                        <span class="hours-row__day">Sun</span>
                        <label class="toggle hours-row__toggle">
                            <input type="checkbox" data-hours-toggle>
                            <span class="toggle__track"></span>
                        </label>
                        <div class="hours-row__times">
                            <input type="time" class="hours-row__time-input" value="09:00" data-open>
                            <span class="hours-row__sep">to</span>
                            <input type="time" class="hours-row__time-input" value="17:00" data-close>
                        </div>
                        <span class="hours-row__closed-label">Closed</span>
                    </div>
                </div>
                <div class="hours-error" id="hoursError">Select at least one open day in Opening Hours</div>
            </div>

            <!-- Section 7: Payment Methods -->
            <div class="form-section" id="section-payment-methods" data-section-label="Payment Methods" data-required-section="false">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">07</div>
                        <h2 class="section-title">Payment Methods</h2>
                    </div>
                </div>

                <div class="checkbox-grid">
                    <div class="checkbox-card">
                        <input type="checkbox" id="payCash" name="paymentMethods" value="Cash">
                        <label class="checkbox-card__label" for="payCash">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Cash
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="payCard" name="paymentMethods" value="Card">
                        <label class="checkbox-card__label" for="payCard">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Card
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="payContactless" name="paymentMethods" value="Contactless">
                        <label class="checkbox-card__label" for="payContactless">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Contactless
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="payApple" name="paymentMethods" value="Apple Pay">
                        <label class="checkbox-card__label" for="payApple">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Apple Pay
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="payGoogle" name="paymentMethods" value="Google Pay">
                        <label class="checkbox-card__label" for="payGoogle">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Google Pay
                        </label>
                    </div>
                    <div class="checkbox-card">
                        <input type="checkbox" id="payTransfer" name="paymentMethods" value="Bank Transfer">
                        <label class="checkbox-card__label" for="payTransfer">
                            <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
                            Bank Transfer
                        </label>
                    </div>
                </div>
            </div>

            <!-- Section 8: Map Coordinates -->
            <div class="form-section" id="section-map-coordinates" data-section-label="Map Coordinates" data-required-section="true">
                <div class="section-header">
                    <div class="section-header__left">
                        <div class="section-number">08</div>
                        <h2 class="section-title">Map Coordinates</h2>
                    </div>
                    <span class="section-badge">Auto-fill available</span>
                </div>

                <div class="coords-note">
                    Enter your postcode above, then click <strong>Lookup Coordinates</strong> to automatically fill in the latitude and longitude for your map pin.
                </div>

                <div class="field-grid">
                    <div>
                        <button type="button" class="btn-lookup" id="btnLookup">
                            <svg class="btn-lookup__icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M11 11L14.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            <span class="btn-lookup__spinner"></span>
                            <span class="btn-lookup__label">Lookup Coordinates</span>
                        </button>
                        <div class="lookup-success" id="lookupSuccess">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <span id="lookupSuccessText">Coordinates found and filled in</span>
                        </div>
                        <div class="lookup-error" id="lookupError">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v3.5M8 11h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                            <span id="lookupErrorText">Could not find coordinates</span>
                        </div>
                    </div>

                    <div class="field-row field-row--two">
                        <div class="field">
                            <label class="field__label" for="latitude">
                                Latitude <span class="required">*</span>
                                <span class="field__hint">Decimal, e.g. 51.2798</span>
                            </label>
                            <input type="text" class="field__input" id="latitude" name="latitude"
                                   placeholder="e.g. 51.2798" required
                                   inputmode="decimal">
                            <div class="field__error" id="latitudeError">Enter a latitude between -90 and 90</div>
                        </div>

                        <div class="field">
                            <label class="field__label" for="longitude">
                                Longitude <span class="required">*</span>
                                <span class="field__hint">Decimal, e.g. 1.0837</span>
                            </label>
                            <input type="text" class="field__input" id="longitude" name="longitude"
                                   placeholder="e.g. 1.0837" required
                                   inputmode="decimal">
                            <div class="field__error" id="longitudeError">Enter a longitude between -180 and 180</div>
                        </div>
                    </div>
                </div>
            </div>

            <template id="depotItemTemplate">
                <div class="depot-item">
                    <div class="depot-item__head">
                        <span class="depot-item__title">Additional Location</span>
                        <button type="button" class="depot-item__remove" data-action="remove-depot">Remove</button>
                    </div>
                    <div class="field-grid">
                        <div class="field-row field-row--two">
                            <div class="field">
                                <label class="field__label">Location Name</label>
                                <input type="text" class="field__input" data-depot-key="locationName" placeholder="e.g. North Depot">
                            </div>
                            <div class="field">
                                <label class="field__label">Contact Phone</label>
                                <input type="text" class="field__input" data-depot-key="phone" placeholder="e.g. 01234 567890">
                            </div>
                        </div>
                        <div class="field">
                            <label class="field__label">Address Line 1</label>
                            <input type="text" class="field__input" data-depot-key="address1" placeholder="e.g. Unit 2, Industrial Estate">
                        </div>
                        <div class="field-row field-row--two">
                            <div class="field">
                                <label class="field__label">City / Town</label>
                                <input type="text" class="field__input" data-depot-key="city" placeholder="e.g. Maidstone">
                            </div>
                            <div class="field">
                                <label class="field__label">Postcode</label>
                                <input type="text" class="field__input" data-depot-key="postcode" placeholder="e.g. ME14 1XX" style="text-transform: uppercase;">
                            </div>
                        </div>
                        <div class="field-row field-row--two">
                            <div class="field">
                                <label class="field__label">Contact Email</label>
                                <input type="email" class="field__input" data-depot-key="email" placeholder="e.g. depot@example.co.uk">
                            </div>
                            <div class="field">
                                <label class="field__label">Service Area / Notes</label>
                                <input type="text" class="field__input" data-depot-key="notes" placeholder="e.g. Covers Medway and surrounding area">
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <!-- Submit -->
            <div class="form-submit">
                <button type="submit" class="btn-submit" id="btnSubmit">
                    <span class="btn-submit__text">Submit Registration</span>
                    <span class="btn-submit__spinner"></span>
                </button>
                <p class="form-disclaimer">
                    Your details will be reviewed before appearing on the Adams Gas stockist directory.
                </p>
            </div>
        </form>
    </div>

    <!-- ========== SUCCESS OVERLAY ========== -->
    <div class="success-overlay" id="successOverlay">
        <div class="success-card">
            <div class="success-icon">
                <svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
            </div>
            <h3 class="success-title">Registration Submitted</h3>
            <p class="success-text">Thank you for registering your business. Your details have been saved and will be reviewed shortly.</p>
            <button class="btn-success-close" id="btnSuccessClose">Submit Another</button>
        </div>
    </div>

    <!-- ========== FOOTER ========== -->
    <footer class="footer">
        <span class="footer__text">&copy; 2026 Adams Gas. All rights reserved.</span>
        <a href="/ag-admin/" class="footer__link">Admin Panel &rarr;</a>
    </footer>

    <script src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/js/form.js'); ?>"></script>
</body>
</html>
