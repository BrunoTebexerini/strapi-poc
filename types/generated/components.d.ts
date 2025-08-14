import type { Schema, Struct } from '@strapi/strapi';

export interface CarouselCard extends Struct.ComponentSchema {
  collectionName: 'components_carousel_card';
  info: {
    displayName: 'Carousel Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    identifier: Schema.Attribute.Integer & Schema.Attribute.Unique;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Component<'carousel.link', false>;
    sectionPage: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CarouselLink extends Struct.ComponentSchema {
  collectionName: 'components_carousel_link';
  info: {
    displayName: 'Link';
  };
  attributes: {
    arrow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    identifier: Schema.Attribute.Integer & Schema.Attribute.Unique;
    label: Schema.Attribute.String;
    redirect: Schema.Attribute.String;
  };
}

export interface HeroBadge extends Struct.ComponentSchema {
  collectionName: 'components_ui_card_badges';
  info: {
    displayName: 'Card Badge';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingBasicPlan extends Struct.ComponentSchema {
  collectionName: 'components_pricing_basic_plan';
  info: {
    displayName: 'Basic Plan';
  };
  attributes: {
    business: Schema.Attribute.Enumeration<['services', 'comercial']> &
      Schema.Attribute.DefaultTo<'services'>;
    button: Schema.Attribute.Component<'pricing.button', false>;
    buttonMobile: Schema.Attribute.Component<'pricing.button', false>;
    icon: Schema.Attribute.Component<'pricing.icon', false>;
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    listLeft: Schema.Attribute.Component<'pricing.list-basic', true>;
    listMobile: Schema.Attribute.JSON;
    listRight: Schema.Attribute.Component<'pricing.list-basic', true>;
    notIncludedListLeft: Schema.Attribute.JSON;
    notIncludedListMobile: Schema.Attribute.JSON;
    notIncludedListRight: Schema.Attribute.JSON;
    price: Schema.Attribute.Component<'pricing.price-basic', false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingBenefits extends Struct.ComponentSchema {
  collectionName: 'components_pricing_benefits';
  info: {
    displayName: 'Benefits';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingButton extends Struct.ComponentSchema {
  collectionName: 'components_pricing_button';
  info: {
    displayName: 'Button Pricing';
  };
  attributes: {
    categoriaPlano: Schema.Attribute.Enumeration<
      ['BASICO', 'AVANCADO', 'MULTIBENEFICIOS', 'EXPERT_ESSENCIAL', 'NONE']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'NONE'>;
    customClass: Schema.Attribute.String;
    icon: Schema.Attribute.Component<'pricing.icon', false>;
    identifier: Schema.Attribute.String & Schema.Attribute.Unique;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    modal: Schema.Attribute.String;
    modifier: Schema.Attribute.Enumeration<
      [
        'primary',
        'secondary',
        'secondary-outline',
        'tertiary',
        'special',
        'link',
      ]
    > &
      Schema.Attribute.DefaultTo<'primary'>;
    ramoAtividade: Schema.Attribute.Enumeration<
      ['SERVICO', 'COMERCIO', 'NONE']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'NONE'>;
    redirect: Schema.Attribute.String;
    show: Schema.Attribute.Component<'pricing.show-item', false>;
  };
}

export interface PricingCommerceType extends Struct.ComponentSchema {
  collectionName: 'components_pricing_commerce_type';
  info: {
    displayName: 'Commerce Type';
  };
  attributes: {
    featurePlans: Schema.Attribute.Component<'pricing.features-group', true>;
    featurePlansAdd: Schema.Attribute.Component<
      'pricing.features-group-additional',
      true
    >;
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    plans: Schema.Attribute.Component<'pricing.plan', true>;
  };
}

export interface PricingConditions extends Struct.ComponentSchema {
  collectionName: 'components_pricing_conditions';
  info: {
    displayName: 'Conditions';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingConditionsGroup extends Struct.ComponentSchema {
  collectionName: 'components_pricing_conditions_group';
  info: {
    displayName: 'Conditions Group';
  };
  attributes: {
    comercial: Schema.Attribute.Component<'pricing.conditions', false>;
    services: Schema.Attribute.Component<'pricing.conditions', false>;
  };
}

export interface PricingFeature extends Struct.ComponentSchema {
  collectionName: 'components_pricing_feature';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    iconHide: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    identifier: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    included: Schema.Attribute.JSON & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tooltipList: Schema.Attribute.JSON;
    tooltipTitle: Schema.Attribute.Text;
  };
}

export interface PricingFeatureAdditional extends Struct.ComponentSchema {
  collectionName: 'components_pricing_feature_additional';
  info: {
    displayName: 'Feature Additional';
  };
  attributes: {
    description: Schema.Attribute.String & Schema.Attribute.Required;
    identifier: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tooltipList: Schema.Attribute.JSON;
    tooltipTitle: Schema.Attribute.String;
  };
}

export interface PricingFeatureMobile extends Struct.ComponentSchema {
  collectionName: 'components_pricing_feature_mobile';
  info: {
    displayName: 'Feature Mobile';
  };
  attributes: {
    icon: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    iconType: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tooltipList: Schema.Attribute.JSON;
    tooltipTitle: Schema.Attribute.Text;
  };
}

export interface PricingFeaturesGroup extends Struct.ComponentSchema {
  collectionName: 'components_pricing_features_group';
  info: {
    displayName: 'Feature Group';
  };
  attributes: {
    features: Schema.Attribute.Component<'pricing.feature', true>;
    identifier: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingFeaturesGroupAdditional extends Struct.ComponentSchema {
  collectionName: 'components_pricing_features_group_additional';
  info: {
    displayName: 'Feature Group Additional';
  };
  attributes: {
    features: Schema.Attribute.Component<'pricing.feature-additional', true>;
    identifier: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingIcon extends Struct.ComponentSchema {
  collectionName: 'components_pricing_icon';
  info: {
    displayName: 'Icon Config';
  };
  attributes: {
    height: Schema.Attribute.String & Schema.Attribute.DefaultTo<'24'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    position: Schema.Attribute.Enumeration<['left', 'right']>;
    width: Schema.Attribute.String & Schema.Attribute.DefaultTo<'24'>;
  };
}

export interface PricingListBasic extends Struct.ComponentSchema {
  collectionName: 'components_pricing_list_basic';
  info: {
    displayName: 'Plan Basic List';
  };
  attributes: {
    iconHide: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    iconPosition: Schema.Attribute.Enumeration<
      ['mobile', 'right', 'left', 'hidden']
    > &
      Schema.Attribute.DefaultTo<'mobile'>;
    identifier: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tooltipList: Schema.Attribute.JSON;
    tooltipTitle: Schema.Attribute.String;
  };
}

export interface PricingMobileCards extends Struct.ComponentSchema {
  collectionName: 'components_pricing_mobile_cards';
  info: {
    displayName: 'Mobile Cards';
  };
  attributes: {
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    plans: Schema.Attribute.JSON;
  };
}

export interface PricingMobileCardsGroup extends Struct.ComponentSchema {
  collectionName: 'components_pricing_mobile_cards_group';
  info: {
    displayName: 'Mobile Cards Group';
  };
  attributes: {
    comercial: Schema.Attribute.Component<'pricing.mobile-cards', false>;
    services: Schema.Attribute.Component<'pricing.mobile-cards', false>;
  };
}

export interface PricingModalBenefits extends Struct.ComponentSchema {
  collectionName: 'components_pricing_modal_benefits';
  info: {
    displayName: 'Modal Benefits';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'pricing.benefits', true>;
  };
}

export interface PricingModalContent extends Struct.ComponentSchema {
  collectionName: 'components_ui_modal_contents';
  info: {
    displayName: 'Modal Content';
  };
  attributes: {
    additionalInformation: Schema.Attribute.Component<
      'pricing.conditions',
      false
    >;
    specialConditions: Schema.Attribute.Component<
      'pricing.conditions-group',
      false
    >;
  };
}

export interface PricingMultibenefitsGroup extends Struct.ComponentSchema {
  collectionName: 'components_pricing_multibenefits';
  info: {
    displayName: 'Multibenefits';
  };
  attributes: {
    modal: Schema.Attribute.Component<'pricing.modal-benefits', false>;
  };
}

export interface PricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_pricing_plans';
  info: {
    displayName: 'Plan';
  };
  attributes: {
    badge: Schema.Attribute.String;
    button: Schema.Attribute.Component<'pricing.button', false>;
    description: Schema.Attribute.String & Schema.Attribute.Required;
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.Component<'pricing.price-config', false> &
      Schema.Attribute.Required;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingPlanMobile extends Struct.ComponentSchema {
  collectionName: 'components_pricing_plans_mobile';
  info: {
    displayName: 'Plan Mobile';
  };
  attributes: {
    addFeatures: Schema.Attribute.Component<'pricing.feature-mobile', false>;
    addFeaturesLabel: Schema.Attribute.String;
    button: Schema.Attribute.Component<'pricing.button', false>;
    description: Schema.Attribute.String;
    features: Schema.Attribute.Component<'pricing.feature-mobile', false>;
    name: Schema.Attribute.String;
    newPrice: Schema.Attribute.String;
    oldPrice: Schema.Attribute.String;
    subdescription: Schema.Attribute.String;
  };
}

export interface PricingPlansFooter extends Struct.ComponentSchema {
  collectionName: 'components_pricing_plans_footers';
  info: {
    displayName: 'Plans Footer';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'pricing.button', true>;
  };
}

export interface PricingPrice extends Struct.ComponentSchema {
  collectionName: 'components_pricing_price';
  info: {
    displayName: 'Price';
  };
  attributes: {
    after: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/m\u00EAs'>;
    before: Schema.Attribute.String & Schema.Attribute.DefaultTo<'a partir de'>;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingPriceBasic extends Struct.ComponentSchema {
  collectionName: 'components_pricing_price_basic';
  info: {
    displayName: 'Plan Basic Price';
  };
  attributes: {
    after: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/m\u00EAs'>;
    currency: Schema.Attribute.String & Schema.Attribute.DefaultTo<'R$'>;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingPriceConfig extends Struct.ComponentSchema {
  collectionName: 'components_pricing_price_configs';
  info: {
    displayName: 'Price Configs';
  };
  attributes: {
    currency: Schema.Attribute.String & Schema.Attribute.DefaultTo<'R$'>;
    from: Schema.Attribute.Component<'pricing.price', false>;
    to: Schema.Attribute.Component<'pricing.price', false>;
  };
}

export interface PricingServiceType extends Struct.ComponentSchema {
  collectionName: 'components_pricing_service_type';
  info: {
    displayName: 'Service Type';
  };
  attributes: {
    checked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    featurePlans: Schema.Attribute.Component<'pricing.features-group', true>;
    featurePlansAdd: Schema.Attribute.Component<
      'pricing.features-group-additional',
      true
    >;
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    multibenefits: Schema.Attribute.Component<
      'pricing.multibenefits-group',
      false
    >;
    plans: Schema.Attribute.Component<'pricing.plan', true>;
  };
}

export interface PricingShowItem extends Struct.ComponentSchema {
  collectionName: 'components_pricing_show_item';
  info: {
    displayName: 'Show Item';
  };
  attributes: {
    comercial: Schema.Attribute.Boolean & Schema.Attribute.Required;
    service: Schema.Attribute.Boolean & Schema.Attribute.Required;
  };
}

export interface PricingToggleOption extends Struct.ComponentSchema {
  collectionName: 'components_pricing_toggle_options';
  info: {
    displayName: 'Toggle';
  };
  attributes: {
    identifier: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    serviceType: Schema.Attribute.Enumeration<['servico', 'comercio']> &
      Schema.Attribute.Required;
  };
}

export interface SectionsBlog extends Struct.ComponentSchema {
  collectionName: 'components_sections_blog';
  info: {
    displayName: 'Blog Section';
  };
  attributes: {
    backgroundColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#f7f9fc'>;
    buttons: Schema.Attribute.Component<'ui.button', true>;
    cards: Schema.Attribute.Component<'carousel.card', true>;
    cardsDesktop: Schema.Attribute.Component<'carousel.card', true>;
    carouselBreakpoints: Schema.Attribute.JSON;
    digitalDot: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    sectionID: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'blog-content'>;
    sectionPage: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    widthCards: Schema.Attribute.String & Schema.Attribute.DefaultTo<'370'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'ui.button', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    cards: Schema.Attribute.Component<'hero.badge', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    customClass: Schema.Attribute.String;
    digitalDot: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    image: Schema.Attribute.Media<'images'>;
    sectionID: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'section-hero'>;
    sectionPage: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    tagHeading: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    > &
      Schema.Attribute.DefaultTo<'h1'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    underTextMobile: Schema.Attribute.Boolean;
  };
}

export interface SectionsPricingTable extends Struct.ComponentSchema {
  collectionName: 'components_sections_pricing_tables';
  info: {
    displayName: 'Pricing Table Section';
  };
  attributes: {
    basicPlan: Schema.Attribute.Component<'pricing.basic-plan', false>;
    checkoutType: Schema.Attribute.Enumeration<['abertura', 'migracao']> &
      Schema.Attribute.DefaultTo<'abertura'>;
    comercial: Schema.Attribute.Component<'pricing.commerce-type', false>;
    footer: Schema.Attribute.Component<'pricing.plans-footer', false>;
    footerMobile: Schema.Attribute.Component<'pricing.plans-footer', false>;
    mobileCards: Schema.Attribute.Component<
      'pricing.mobile-cards-group',
      false
    >;
    modal: Schema.Attribute.Component<'pricing.modal-content', false>;
    sectionID: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'section-pricing'>;
    services: Schema.Attribute.Component<'pricing.service-type', false>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Conhe\u00E7a nossos planos'>;
    toggle: Schema.Attribute.Component<'pricing.toggle-option', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
  };
}

export interface UiButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    categoriaPlano: Schema.Attribute.Enumeration<
      ['BASICO', 'AVANCADO', 'MULTIBENEFICIOS', 'EXPERT_ESSENCIAL', 'NONE']
    > &
      Schema.Attribute.DefaultTo<'NONE'>;
    checkoutType: Schema.Attribute.Enumeration<['abertura', 'migracao']>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    modal: Schema.Attribute.String;
    modifier: Schema.Attribute.Enumeration<
      ['primary', 'secondary-outline', 'trtiary']
    >;
    ramoAtividade: Schema.Attribute.Enumeration<
      ['SERVICO', 'COMERCIO', 'NONE']
    > &
      Schema.Attribute.DefaultTo<'NONE'>;
    target: Schema.Attribute.Boolean;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'carousel.card': CarouselCard;
      'carousel.link': CarouselLink;
      'hero.badge': HeroBadge;
      'pricing.basic-plan': PricingBasicPlan;
      'pricing.benefits': PricingBenefits;
      'pricing.button': PricingButton;
      'pricing.commerce-type': PricingCommerceType;
      'pricing.conditions': PricingConditions;
      'pricing.conditions-group': PricingConditionsGroup;
      'pricing.feature': PricingFeature;
      'pricing.feature-additional': PricingFeatureAdditional;
      'pricing.feature-mobile': PricingFeatureMobile;
      'pricing.features-group': PricingFeaturesGroup;
      'pricing.features-group-additional': PricingFeaturesGroupAdditional;
      'pricing.icon': PricingIcon;
      'pricing.list-basic': PricingListBasic;
      'pricing.mobile-cards': PricingMobileCards;
      'pricing.mobile-cards-group': PricingMobileCardsGroup;
      'pricing.modal-benefits': PricingModalBenefits;
      'pricing.modal-content': PricingModalContent;
      'pricing.multibenefits-group': PricingMultibenefitsGroup;
      'pricing.plan': PricingPlan;
      'pricing.plan-mobile': PricingPlanMobile;
      'pricing.plans-footer': PricingPlansFooter;
      'pricing.price': PricingPrice;
      'pricing.price-basic': PricingPriceBasic;
      'pricing.price-config': PricingPriceConfig;
      'pricing.service-type': PricingServiceType;
      'pricing.show-item': PricingShowItem;
      'pricing.toggle-option': PricingToggleOption;
      'sections.blog': SectionsBlog;
      'sections.hero': SectionsHero;
      'sections.pricing-table': SectionsPricingTable;
      'ui.button': UiButton;
    }
  }
}
