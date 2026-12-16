import PropTypes from 'prop-types';
import React from 'react';

import applabMsg from '@cdo/applab/locale';

import EnumPropertyRow from './EnumPropertyRow';

export const VERTICAL_ALIGNMENT_TOP = 'top';
export const VERTICAL_ALIGNMENT_MIDDLE = 'middle';
export const VERTICAL_ALIGNMENT_BOTTOM = 'bottom';

const VERTICAL_ALIGNMENTS = [
  VERTICAL_ALIGNMENT_TOP,
  VERTICAL_ALIGNMENT_MIDDLE,
  VERTICAL_ALIGNMENT_BOTTOM,
];

export default function VerticalAlignmentPropertyRow(props) {
  return (
    <EnumPropertyRow
      desc={applabMsg.designElementProperty_verticalAlignment()}
      initialValue={props.initialValue}
      options={VERTICAL_ALIGNMENTS}
      displayOptions={VERTICAL_ALIGNMENTS.map(verticalAlignment =>
        applabMsg[
          `designElementProperty_verticalAlignment_${verticalAlignment}`
        ]()
      )}
      handleChange={props.handleChange}
    />
  );
}

VerticalAlignmentPropertyRow.propTypes = {
  initialValue: PropTypes.string,
  handleChange: PropTypes.func.isRequired,
};
