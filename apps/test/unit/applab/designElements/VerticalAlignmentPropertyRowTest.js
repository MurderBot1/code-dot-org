import {shallow} from 'enzyme'; // eslint-disable-line no-restricted-imports
import React from 'react';
import sinon from 'sinon'; // eslint-disable-line no-restricted-imports

import EnumPropertyRow from '@cdo/apps/applab/designElements/EnumPropertyRow';
import VerticalAlignmentPropertyRow, {
  VERTICAL_ALIGNMENT_TOP,
  VERTICAL_ALIGNMENT_MIDDLE,
  VERTICAL_ALIGNMENT_BOTTOM,
} from '@cdo/apps/applab/designElements/VerticalAlignmentPropertyRow';

import {expect} from '../../../util/reconfiguredChai'; // eslint-disable-line no-restricted-imports

describe('VerticalAlignmentPropertyRow', () => {
  let initialValue;
  let handleChange;
  let wrapper;

  beforeEach(() => {
    initialValue = VERTICAL_ALIGNMENT_TOP;
    handleChange = sinon.stub();
    wrapper = shallow(
      <VerticalAlignmentPropertyRow
        initialValue={initialValue}
        handleChange={handleChange}
      />
    );
  });

  it('renders EnumPropertyRow with correct props', () => {
    const enumPropertyRow = wrapper.find(EnumPropertyRow);

    expect(enumPropertyRow.prop('desc')).to.equal('vertical alignment');
    expect(enumPropertyRow.prop('initialValue')).to.equal(initialValue);
    expect(enumPropertyRow.prop('options')).to.deep.equal([
      VERTICAL_ALIGNMENT_TOP,
      VERTICAL_ALIGNMENT_MIDDLE,
      VERTICAL_ALIGNMENT_BOTTOM,
    ]);
    expect(enumPropertyRow.prop('displayOptions')).to.deep.equal([
      'top',
      'middle',
      'bottom',
    ]);
    expect(enumPropertyRow.prop('handleChange')).to.equal(handleChange);
  });

  it('calls handleChange when the value changes', () => {
    const enumPropertyRow = wrapper.find(EnumPropertyRow);
    const newValue = VERTICAL_ALIGNMENT_MIDDLE;

    enumPropertyRow.props().handleChange(newValue);

    expect(handleChange).to.have.been.calledOnceWith(newValue);
  });
});
